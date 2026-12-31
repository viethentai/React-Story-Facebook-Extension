// Chống thu hồi: giữ tạm nội dung tin đã hiện, chỉ trong bộ nhớ của tab (đóng tab là mất).
(() => {
  const UNSENT = /(đã (xóa|xoá|thu hồi|gỡ) (một )?tin nhắn|tin nhắn đã (được |bị )?thu hồi|(unsent|removed) a message|message was unsent)/i;
  const OWN = /(bạn đã (xóa|xoá|thu hồi|gỡ)|you (unsent|removed))/i;
  const NOTE = "react-unsent-note";

  let enabled = false;
  const byId = new Map();
  let byWrapper = new WeakMap();
  let scheduled = false;
  // Tin thoại: nhớ tin vừa bấm để gán đúng âm thanh được phát.
  const audioById = new Map();
  let clicked = { id: "", time: 0 };

  function read(row) {
    const clone = row.cloneNode(true);
    clone.querySelectorAll(`.${NOTE}`).forEach((note) => note.remove());
    const texts = [...clone.querySelectorAll('[dir="auto"]')]
      .filter((node) => !node.querySelector('[dir="auto"]'))
      .map((node) => node.textContent.trim())
      .filter(Boolean);
    const text = texts.length ? [...new Set(texts)].join(" · ") : clone.textContent.trim();
    // Lấy ảnh, sticker, video, âm thanh. Bỏ avatar và emoji nhỏ (dưới 48px).
    const media = [];
    row.querySelectorAll('img, video, audio, [style*="background-image"]').forEach((node) => {
      if (node.closest(`.${NOTE}`)) return;
      const { width, height } = node.getBoundingClientRect();
      const tag = node.tagName.toLowerCase();
      if (tag !== "audio" && width < 48) return;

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
    note.style.cssText = "margin:4px 12px 4px 50px;width:fit-content;max-width:65%;overflow-wrap:anywhere;padding:6px 10px;border:1px dashed #f0932b;border-radius:10px;font-size:13px;color:var(--primary-text,inherit);white-space:pre-wrap;";
    const audio = audioById.get(saved.id);
    if (saved.voice) {
      parts.length = 0;
      parts.push(`Tin thoại (${saved.voice})${audio ? "" : ", chưa lưu được âm thanh vì tin chưa được bấm nghe"}`);
    }
    const media = audio ? [...saved.media, { tag: "audio", src: audio }] : saved.media;
    const empty = !parts.length && !media.length;
    note.textContent = `Đã thu hồi: ${empty ? "(loại tin này chưa lưu được)" : parts.join(" · ")}`;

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
    row.appendChild(note);
  }

  function scan() {
    scheduled = false;
    if (!enabled || !location.pathname.startsWith("/messages")) return;

    // Mỗi tin nhắn trên Messenger web được đánh dấu bằng data-message-id.
    const messages = document.querySelectorAll("[data-message-id]");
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

  function setEnabled(value) {
    enabled = Boolean(value);
    document.documentElement.dataset.reactUnsend = enabled ? "on" : "off";
    if (!enabled) {
      byId.clear();
      audioById.clear();
      byWrapper = new WeakMap();
      document.querySelectorAll(`.${NOTE}`).forEach((note) => note.remove());
    }
    schedule();
  }

  document.addEventListener("click", (event) => {
    const message = event.target.closest?.("[data-message-id]");
    if (message) clicked = { id: message.getAttribute("data-message-id"), time: Date.now() };
  }, true);

  window.addEventListener("message", (event) => {
    if (event.source !== window || event.data?.source !== "react-unsend-voice") return;
    if (!enabled || !clicked.id || Date.now() - clicked.time > 10000) return;
    const { blob, src } = event.data;
    const url = blob instanceof Blob ? URL.createObjectURL(blob) : src;
    if (url) audioById.set(clicked.id, url);
  });

  chrome.storage.local.get({ antiUnsendEnabled: false }, (data) => setEnabled(data.antiUnsendEnabled));
  chrome.storage.onChanged.addListener((changes, area) => {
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
