// Chống thu hồi: giữ tạm nội dung tin đã hiện, chỉ trong bộ nhớ của tab (đóng tab là mất).
(() => {
  const UNSENT = /(đã (xóa|xoá|thu hồi|gỡ) (một )?tin nhắn|tin nhắn đã (được |bị )?thu hồi|(unsent|removed) a message|message was unsent)/i;
  const OWN = /(bạn đã (xóa|xoá|thu hồi|gỡ)|you (unsent|removed))/i;
  const NOTE = "react-unsent-note";

  let enabled = false;
  let cache = new WeakMap();
  let previous = [];
  let thread = "";
  let scheduled = false;

  function read(row) {
    const clone = row.cloneNode(true);
    clone.querySelectorAll(`.${NOTE}`).forEach((note) => note.remove());
    const texts = [...clone.querySelectorAll('[dir="auto"]')]
      .filter((node) => !node.querySelector('[dir="auto"]'))
      .map((node) => node.textContent.trim())
      .filter(Boolean);
    const text = texts.length ? [...new Set(texts)].join(" · ") : clone.textContent.trim();
    // Bỏ avatar và emoji nhỏ, chỉ giữ ảnh trong tin nhắn.
    const images = [...row.querySelectorAll("img")]
      .filter((img) => !img.closest(`.${NOTE}`) && img.width >= 100)
      .map((img) => img.src);
    return { text, images };
  }

  // Dùng khi Facebook thay hẳn phần tử: tìm nội dung cũ qua tin liền trước hoặc liền sau.
  function findReplaced(rows, index) {
    for (const step of [-1, 1]) {
      const neighbor = rows[index + step];
      const at = previous.indexOf(neighbor);
      const old = at >= 0 ? previous[at - step] : null;
      if (old && !old.isConnected) return cache.get(old);
    }
    return null;
  }

  function showNote(row, saved) {
    const note = document.createElement("div");
    note.className = NOTE;
    note.style.cssText = "margin:4px 12px;padding:6px 10px;border:1px dashed #f0932b;border-radius:10px;font-size:13px;color:var(--primary-text,inherit);white-space:pre-wrap;";
    note.textContent = `Đã thu hồi: ${saved.text}`;
    for (const src of saved.images) {
      const image = document.createElement("img");
      image.src = src;
      image.style.cssText = "display:block;max-width:200px;margin-top:6px;border-radius:8px;";
      note.appendChild(image);
    }
    row.appendChild(note);
  }

  function scan() {
    scheduled = false;
    if (!enabled || !location.pathname.startsWith("/messages")) return;

    // Đổi đoạn chat thì xóa bộ nhớ để không gán nhầm tin giữa hai đoạn.
    if (thread !== location.pathname) {
      thread = location.pathname;
      cache = new WeakMap();
      previous = [];
    }

    const rows = [...document.querySelectorAll('[role="main"] [role="row"]')];
    rows.forEach((row, index) => {
      const current = read(row);
      if (current.text.length < 120 && UNSENT.test(current.text.normalize("NFC"))) {
        if (OWN.test(current.text.normalize("NFC")) || row.querySelector(`.${NOTE}`)) return;
        const saved = cache.get(row) || findReplaced(rows, index);
        if (saved) {
          cache.set(row, saved);
          showNote(row, saved);
        }
        return;
      }
      // Dòng đang trống (đang vẽ lại) thì giữ nội dung đã lưu.
      if (current.text || current.images.length) cache.set(row, current);
    });
    previous = rows;
    // Trạng thái để kiểm tra lỗi, không chứa nội dung tin nhắn.
    document.documentElement.dataset.reactUnsend = `rows:${rows.length}`;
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
      cache = new WeakMap();
      previous = [];
      document.querySelectorAll(`.${NOTE}`).forEach((note) => note.remove());
    }
    schedule();
  }

  chrome.storage.local.get({ antiUnsendEnabled: false }, (data) => setEnabled(data.antiUnsendEnabled));
  chrome.storage.onChanged.addListener((changes, area) => {
    if (area === "local" && changes.antiUnsendEnabled) setEnabled(changes.antiUnsendEnabled.newValue);
  });
  new MutationObserver(schedule).observe(document.documentElement, {
    childList: true,
    subtree: true,
    characterData: true
  });
})();
