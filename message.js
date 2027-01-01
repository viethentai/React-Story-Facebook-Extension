// Chống thu hồi: giữ tạm nội dung tin đã hiện, chỉ trong bộ nhớ của tab (đóng tab là mất).
(() => {
  const UNSENT = /(đã (xóa|xoá|thu hồi|gỡ) (một )?tin nhắn|tin nhắn đã (được |bị )?thu hồi|(unsent|removed) a message|message was unsent)/i;
  const OWN = /(bạn đã (xóa|xoá|thu hồi|gỡ)|you (unsent|removed))/i;
  const NOTE = "react-unsent-note";
  const HIDDEN = "data-react-unsent-hidden";
  // Facebook floating chat rows from the supplied DOM sample.
  const FLOATING_CHAT_ROW_SELECTOR = ".x78zum5.xdt5ytf.x1n2onr6[data-message-id]";

  let enabled = false;
  let language = "vi";
  const tr = (vi, en) => (language === "en" ? en : vi);
  const byId = new Map();
  let byWrapper = new WeakMap();
  let scheduled = false;
  // Tin thoại: nhớ tin vừa bấm để gán đúng âm thanh được phát.
  const audioById = new Map();
  const clickedVoiceMessages = new Map();

  function read(row) {
    const clone = row.cloneNode(true);
    clone.querySelectorAll(`.${NOTE}`).forEach((note) => note.remove());
    const texts = [...clone.querySelectorAll('[dir="auto"]')]
      .filter((node) => !node.querySelector('[dir="auto"]'))
      .map((node) => node.textContent.trim())
      .filter(Boolean);
    const text = texts.length ? [...new Set(texts)].join(" · ") : clone.textContent.trim();
    // Lấy ảnh, sticker, video, âm thanh. Bỏ avatar nhỏ nhưng giữ icon emoji có alt.
    const media = [];
    row.querySelectorAll('img, video, audio, [style*="background-image"]').forEach((node) => {
      if (node.closest(`.${NOTE}`)) return;
      const { width, height } = node.getBoundingClientRect();
      const tag = node.tagName.toLowerCase();
      const hasEmojiAlt = tag === "img" && /\p{Extended_Pictographic}/u.test(node.getAttribute("alt") || "");
      if (tag !== "audio" && width < 48 && !hasEmojiAlt) return;

      if (tag === "img" || tag === "video" || tag === "audio") {
        const src = node.currentSrc || node.src;
        if (src) media.push({ tag, src });
        return;
      }

      // Sticker động thường là ảnh nền: giữ nguyên khung cắt để hiện đúng hình.
      const { backgroundImage, backgroundSize, backgroundPosition } = node.style;
      if (backgroundImage.startsWith("url(")) {
        media.push({ tag: "div", width, height, backgroundImage, backgroundSize, backgroundPosition });
      }
    });
    // Tin thoại có thanh trượt và đồng hồ, không có file âm thanh trên trang.
    const timer = row.querySelector('[role="slider"]') && row.querySelector('[role="timer"]');
    return { text, media, voice: timer ? timer.textContent.trim() : "" };
  }

  // Tìm cột chứa bong bóng thông báo (nằm cạnh avatar) và màu nền của bong bóng.
  function findNotice(row) {
    const leaf = [...row.querySelectorAll('[dir="auto"]')]
      .find((node) => !node.querySelector('[dir="auto"]') && UNSENT.test(node.textContent.normalize("NFC")));
    if (!leaf) return {};

    let column = leaf;
    let background = "";
    while (column !== row) {
      const color = getComputedStyle(column).backgroundColor;
      if (!background && color !== "transparent" && color !== "rgba(0, 0, 0, 0)") background = color;
      if (column.parentElement.children.length > 1) return { column, background };
      column = column.parentElement;
    }
    return { background };
  }

  function showNote(row, saved) {
    // Bỏ tên người gửi ở đầu nội dung đã lưu (tên lấy từ dòng thông báo).
    const notice = read(row).text.normalize("NFC");
    const sender = notice.match(/(?:^|· )([^·]+?) (?:đã|unsent|removed) /)?.[1];
    const parts = saved.text.split(" · ");
    if (sender && parts[0]?.normalize("NFC") === sender) {
      parts.shift();
    }

    const note = document.createElement("div");
    note.className = NOTE;
    note.style.cssText = "display:flex;flex-direction:column;align-items:flex-start;max-width:65%;min-width:0;";
    const audio = audioById.get(saved.id);
    if (saved.voice) {
      parts.length = 0;
      const missing = audio ? "" : tr(", chưa lưu được âm thanh vì tin chưa được bấm nghe", ", audio not saved because it was not played");
      parts.push(`${tr("Tin thoại", "Voice message")} (${saved.voice})${missing}`);
    }
    const media = audio ? [...saved.media, { tag: "audio", src: audio }] : saved.media;
    const empty = !parts.length && !media.length;
    const { column, background } = findNotice(row);
    const text = empty ? tr("(loại tin này chưa lưu được)", "(this message type cannot be saved yet)") : parts.join(" · ");

    if (text) {
      const bubble = document.createElement("div");
      // Dùng màu nền của bong bóng gốc để khớp với chủ đề đoạn chat.
      const color = background || "var(--comment-background, #3a3b3c)";
      const [r, g, b] = (background.match(/\d+/g) || []).map(Number);
      const textColor = background ? (r * 0.3 + g * 0.6 + b * 0.1 < 140 ? "#ffffff" : "#050505") : "var(--primary-text, inherit)";
      bubble.style.cssText = `padding:8px 12px;border-radius:18px;font-size:15px;white-space:pre-wrap;overflow-wrap:anywhere;background:${color};color:${textColor};`;
      bubble.textContent = text;
      note.appendChild(bubble);
    }

    for (const item of media) {
      const element = document.createElement(item.tag);
      element.style.cssText = "display:block;max-width:200px;margin-top:6px;border-radius:8px;";
      if (item.tag === "div") {
        Object.assign(element.style, {
          width: `${item.width}px`,
          height: `${item.height}px`,
          backgroundImage: item.backgroundImage,
          backgroundSize: item.backgroundSize,
          backgroundPosition: item.backgroundPosition
        });
      } else {
        element.src = item.src;
        if (item.tag !== "img") element.controls = true;
      }
      note.appendChild(element);
    }
    const label = document.createElement("div");
    label.style.cssText = "margin:2px 12px 0;font-size:11px;color:#f0932b;";
    label.textContent = tr("Đã thu hồi", "Unsent");
    note.appendChild(label);

    if (column) {
      column.before(note);
      column.setAttribute(HIDDEN, "");
      column.style.display = "none";
    } else {
      row.appendChild(note);
    }
  }

  function scan() {
    scheduled = false;
    if (!enabled) return;

    // Keep the broad selector on the full Messages page. On other Facebook pages,
    // only inspect rows matching the temporary class selector inside an open chat log.
    const messageRows = new Set();
    if (location.pathname.startsWith("/messages")) {
      document.querySelectorAll("[data-message-id]").forEach((message) => messageRows.add(message));
    }
    document.querySelectorAll('[role="log"]').forEach((chatLog) => {
      chatLog.querySelectorAll(FLOATING_CHAT_ROW_SELECTOR).forEach((message) => messageRows.add(message));
    });
    const messages = [...messageRows];
    messages.forEach((message) => {
      const id = message.getAttribute("data-message-id");
      // Dự phòng khi tin đã thu hồi mang mã khác: nhớ theo khung chứa tin.
      const wrapper = message.closest("[data-virtualized]") || message;
      const current = read(message);
      const text = current.text.normalize("NFC");

      if (text.length < 120 && UNSENT.test(text)) {
        if (OWN.test(text) || message.querySelector(`.${NOTE}`)) return;
        const fallback = byWrapper.get(wrapper);
        const saved = byId.get(id) || (fallback?.thread === location.pathname ? fallback.data : null);
        if (saved) {
          byId.set(id, saved);
          showNote(message, saved);
        }
        return;
      }

      // Khung đang trống (đang vẽ lại) thì giữ nội dung đã lưu.
      if (!current.text && !current.media.length && !current.voice) return;
      current.id = id;
      byId.set(id, current);
      byWrapper.set(wrapper, { thread: location.pathname, data: current });
      // Giới hạn bộ nhớ: bỏ tin cũ nhất.
      if (byId.size > 1000) byId.delete(byId.keys().next().value);
    });

    // Trạng thái để kiểm tra lỗi, không chứa nội dung tin nhắn.
    document.documentElement.dataset.reactUnsend = `rows:${messages.length} saved:${byId.size}`;
  }

  function schedule() {
    if (scheduled || !enabled) return;
    scheduled = true;
    setTimeout(scan, 100);
  }

  function removeNotes() {
      document.querySelectorAll(`.${NOTE}`).forEach((note) => note.remove());
      document.querySelectorAll(`[${HIDDEN}]`).forEach((column) => {
        column.style.display = "";
        column.removeAttribute(HIDDEN);
      });
  }

  function setEnabled(value) {
    enabled = Boolean(value);
    document.documentElement.dataset.reactUnsend = enabled ? "on" : "off";
    if (!enabled) {
      byId.clear();
      audioById.clear();
      byWrapper = new WeakMap();
      removeNotes();
    }
    schedule();
  }

  document.addEventListener("click", (event) => {
    const message = event.target.closest?.("[data-message-id]");
    if (message) {
      const id = message.getAttribute("data-message-id");
      const now = Date.now();
      clickedVoiceMessages.set(id, now);
      for (const [messageId, time] of clickedVoiceMessages) {
        if (now - time > 10000) clickedVoiceMessages.delete(messageId);
      }
      while (clickedVoiceMessages.size > 20) {
        clickedVoiceMessages.delete(clickedVoiceMessages.keys().next().value);
      }
    }
  }, true);

  window.addEventListener("message", (event) => {
    if (event.source !== window || event.data?.source !== "react-unsend-voice") return;
    const clickedAt = clickedVoiceMessages.get(event.data.messageId);
    if (!enabled || !clickedAt || Date.now() - clickedAt > 10000) return;
    const { blob, src } = event.data;
    const url = blob instanceof Blob ? URL.createObjectURL(blob) : src;
    if (url) audioById.set(event.data.messageId, url);
  });

  chrome.storage.local.get({ antiUnsendEnabled: false, uiLanguage: "vi" }, (data) => {
    language = data.uiLanguage;
    setEnabled(data.antiUnsendEnabled);
  });
  chrome.storage.onChanged.addListener((changes, area) => {
    if (area === "local" && changes.uiLanguage) {
      language = changes.uiLanguage.newValue;
      removeNotes();
      schedule();
    }
    if (area === "local" && changes.antiUnsendEnabled) setEnabled(changes.antiUnsendEnabled.newValue);
  });
  // Sticker và ảnh tải xong mới có kích thước, nên quét lại lúc đó.
  document.addEventListener("load", schedule, true);
  new MutationObserver(schedule).observe(document.documentElement, {
    childList: true,
    subtree: true,
    characterData: true
  });
})();
