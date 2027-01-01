(() => {
  const DEFAULT_CONFIG = {
    stealthEnabled: true,
    stealthKeywords: [
      "storiesUpdateSeenStateMutation",
      "updateStorySeenState",
      "storySeenState",
      "StorySeen"
    ],
    stealthBlockedCount: 0,
    stealthDiagnosticsEnabled: false,
    stealthRequestDiagnostics: []
  };
  const observedRequestKeys = new Set();
  let diagnosticLog = [];
  let diagnosticsWereEnabled = false;

  function postConfig(config) {
    window.postMessage(
      {
        source: "fb-story-stealth-bridge",
        type: "CONFIG",
        enabled: config.stealthEnabled,
        keywords: config.stealthKeywords,
        diagnosticsEnabled: config.stealthDiagnosticsEnabled
      },
      window.location.origin
    );
  }

  function loadAndPushConfig() {
    chrome.storage.local.get(DEFAULT_CONFIG, (data) => {
      diagnosticLog = Array.isArray(data.stealthRequestDiagnostics)
        ? data.stealthRequestDiagnostics
        : [];
      if (data.stealthDiagnosticsEnabled && !diagnosticsWereEnabled) observedRequestKeys.clear();
      diagnosticsWereEnabled = Boolean(data.stealthDiagnosticsEnabled);
      postConfig(data);
    });
  }

  loadAndPushConfig();

  chrome.storage.onChanged.addListener((changes, areaName) => {
    if (areaName !== "local") return;
    if (changes.stealthRequestDiagnostics) {
      diagnosticLog = Array.isArray(changes.stealthRequestDiagnostics.newValue)
        ? changes.stealthRequestDiagnostics.newValue
        : [];
    }
    if (changes.stealthEnabled || changes.stealthKeywords || changes.stealthDiagnosticsEnabled) {
      loadAndPushConfig();
    }
  });

  window.addEventListener("message", (event) => {
    // Tab cũ còn chạy script sau khi extension được tải lại thì bỏ qua.
    if (!chrome.runtime?.id) return;
    if (event.source !== window) return;
    if (event.origin !== window.location.origin) return;
    const data = event.data;
    if (!data || data.source !== "fb-story-stealth-main") return;

    if (data.type === "REQUEST_CONFIG") {
      loadAndPushConfig();
      return;
    }

    if (data.type === "BLOCKED") {
      chrome.storage.local.get({ stealthBlockedCount: 0 }, (stored) => {
        chrome.storage.local.set({
          stealthBlockedCount: (stored.stealthBlockedCount || 0) + 1
        });
      });
      return;
    }

    if (data.type === "OBSERVED_REQUEST") {
      const name = typeof data.name === "string" ? data.name.slice(0, 160) : "";
      const docId = typeof data.docId === "string" && /^\d+$/.test(data.docId) ? data.docId : "";
      const transport = ["graphql", "websocket", "fetch", "xhr"].includes(data.transport)
        ? data.transport
        : "unknown";
      if (!name) return;
      const key = `${transport}:${name}:${docId}`;
      if (observedRequestKeys.has(key)) return;
      observedRequestKeys.add(key);
      if (diagnosticLog.some((item) => item?.name === name && item?.docId === docId && (item?.transport || "graphql") === transport)) return;
      diagnosticLog = [...diagnosticLog, { name, docId, transport }].slice(-50);
      chrome.storage.local.set({ stealthRequestDiagnostics: diagnosticLog });
    }
  });
})();
