(() => {
  if (window.__fbStoryStealthInstalled) return;
  window.__fbStoryStealthInstalled = true;

  const DEFAULT_KEYWORDS = [
    "storiesUpdateSeenStateMutation",
    "updateStorySeenState",
    "storySeenState",
    "StorySeen"
  ];

  // Mặc định bật để tránh lọt request trong vài ms đầu trước khi bridge.js gửi config
  const state = {
    enabled: true,
    keywords: [...DEFAULT_KEYWORDS],
    diagnosticsEnabled: false
  };
  const observedRequestKeys = new Set();

  function isGraphQLUrl(url) {
    if (!url || typeof url !== "string") return false;
    return url.includes("/api/graphql");
  }

  function bodyToString(body) {
    if (!body) return "";
    if (typeof body === "string") return body;
    if (body instanceof URLSearchParams) return body.toString();
    if (body instanceof FormData) {
      const pairs = [];
      for (const [key, value] of body.entries()) {
        if (typeof value === "string") {
          pairs.push(`${key}=${value}`);
        }
      }
      return pairs.join("&");
    }
    return "";
  }

  // Chỉ lấy tên request và doc_id, không dò trong nội dung còn lại.
  function getRequestIds(bodyText) {
    const params = new URLSearchParams(bodyText);
    return {
      name: params.get("fb_api_req_friendly_name") || "",
      docId: params.get("doc_id") || ""
    };
  }

  function shouldBlock(url, bodyText) {
    if (!isGraphQLUrl(url)) return { block: false, reason: "" };
    if (!bodyText) return { block: false, reason: "" };

    const { name, docId } = getRequestIds(bodyText);
    if (state.diagnosticsEnabled && name && /^\d+$/.test(docId)) {
      const key = `${name}:${docId}`;
      if (!observedRequestKeys.has(key)) {
        observedRequestKeys.add(key);
        if (observedRequestKeys.size > 200) {
          observedRequestKeys.delete(observedRequestKeys.values().next().value);
        }
        window.postMessage({
          source: "fb-story-stealth-main",
          type: "OBSERVED_REQUEST",
          name: name.slice(0, 160),
          docId: /^\d+$/.test(docId) ? docId : ""
        }, window.location.origin);
      }
    }
    if (!state.enabled) return { block: false, reason: "" };
    const lowerName = name.toLowerCase();

    for (const rawKeyword of state.keywords) {
      const keyword = rawKeyword.trim();
      if (!keyword) continue;
      // Số là doc_id (phải khớp đúng), chữ là (một phần) tên request.
      const matched = /^\d+$/.test(keyword)
        ? docId === keyword
        : lowerName.includes(keyword.toLowerCase());
      if (matched) {
        return { block: true, reason: name || keyword };
      }
    }

    return { block: false, reason: "" };
  }

  function notifyBlocked(reason) {
    window.postMessage(
      {
        source: "fb-story-stealth-main",
        type: "BLOCKED",
        reason
      },
      window.location.origin
    );
  }

  // Nhận cấu hình từ bridge.js (isolated world)
  window.addEventListener("message", (event) => {
    if (event.source !== window) return;
    if (event.origin !== window.location.origin) return;
    const data = event.data;
    if (!data || data.source !== "fb-story-stealth-bridge") return;

    if (data.type === "CONFIG") {
      state.enabled = Boolean(data.enabled);
      if (Array.isArray(data.keywords)) {
        state.keywords = data.keywords;
      }
      if (data.diagnosticsEnabled && !state.diagnosticsEnabled) observedRequestKeys.clear();
      state.diagnosticsEnabled = Boolean(data.diagnosticsEnabled);
    }
  });

  // Chủ động xin cấu hình mới nhất nếu bridge.js load sau
  window.postMessage(
    {
      source: "fb-story-stealth-main",
      type: "REQUEST_CONFIG"
    },
    window.location.origin
  );

  // Hook window.fetch
  const originalFetch = window.fetch;
  window.fetch = async function (...args) {
    try {
      const [input, init] = args;
      const url = typeof input === "string" ? input : input?.url || "";
      let bodyText = bodyToString(init?.body);
      if (!bodyText && isGraphQLUrl(url) && typeof Request !== "undefined" && input instanceof Request) {
        bodyText = await input.clone().text();
      }
      const check = shouldBlock(url, bodyText);

      if (check.block) {
        notifyBlocked(check.reason);
        return new Response(JSON.stringify({ data: {} }), {
          status: 200,
          statusText: "OK",
          headers: { "Content-Type": "application/json; charset=utf-8" }
        });
      }
    } catch {
      // Lỗi kiểm tra thì để request đi bình thường.
    }

    return originalFetch.apply(this, args);
  };

  // Hook XMLHttpRequest
  const originalOpen = XMLHttpRequest.prototype.open;
  const originalSend = XMLHttpRequest.prototype.send;

  XMLHttpRequest.prototype.open = function (method, url, ...rest) {
    this.__fbssUrl = typeof url === "string" ? url : url?.toString() || "";
    return originalOpen.call(this, method, url, ...rest);
  };

  XMLHttpRequest.prototype.send = function (body) {
    try {
      const bodyText = bodyToString(body);
      const check = shouldBlock(this.__fbssUrl, bodyText);

      if (check.block) {
        notifyBlocked(check.reason);

        const fakeResponse = JSON.stringify({ data: {} });
        Object.defineProperty(this, "readyState", {
          configurable: true,
          value: 4
        });
        Object.defineProperty(this, "status", {
          configurable: true,
          value: 200
        });
        Object.defineProperty(this, "statusText", {
          configurable: true,
          value: "OK"
        });
        Object.defineProperty(this, "responseText", {
          configurable: true,
          value: fakeResponse
        });
        Object.defineProperty(this, "response", {
          configurable: true,
          value: this.responseType === "json" ? { data: {} } : fakeResponse
        });

        queueMicrotask(() => {
          this.dispatchEvent(new Event("readystatechange"));
          this.dispatchEvent(new ProgressEvent("load"));
          this.dispatchEvent(new ProgressEvent("loadend"));
        });
        return;
      }
    } catch {
      // Lỗi kiểm tra thì để request đi bình thường.
    }

    return originalSend.call(this, body);
  };
})();
