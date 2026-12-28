(() => {
  const DEFAULT_CONFIG = {
    stealthEnabled: true,
    stealthKeywords: [
      "storiesUpdateSeenStateMutation",
      "updateStorySeenState",
      "storySeenState",
      "StorySeen"
    ],
    stealthBlockedCount: 0
  };

  function postConfig(config) {
    window.postMessage(
      {
        source: "fb-story-stealth-bridge",
        type: "CONFIG",
        stealthEnabled: config.stealthEnabled,
        stealthKeywords: config.stealthKeywords
      },
      window.location.origin
    );
  }

  function loadAndPushConfig() {
    chrome.storage.local.get(DEFAULT_CONFIG, (data) => {
      postConfig(data);
    });
  }

  loadAndPushConfig();

  chrome.storage.onChanged.addListener((changes, areaName) => {
    if (areaName !== "local") return;
    if (changes.stealthEnabled || changes.stealthKeywords) {
      loadAndPushConfig();
    }
  });

  window.addEventListener("message", (event) => {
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
          stealthBlockedCount: (stored.blockedCount || 0) + 1
        });
      });
    }
  });
})();
