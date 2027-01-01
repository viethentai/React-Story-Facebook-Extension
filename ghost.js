// Chế độ đọc ẩn: phủ khung chat nhỏ để không bấm nhầm, vì Facebook chỉ báo "đã xem" khi tương tác với khung.
(() => {
  let enabled = false;
  let language = "vi";
  let timer = 0;
  const overlays = new Map(); // khung chat -> lớp phủ
  const unlocked = new WeakSet(); // đã bấm "trả lời"
  const userOpened = new WeakSet(); // người dùng tự mở: không khóa
  const known = new WeakSet();
  let openedAt = 0;
  const isOpen = (chat) => unlocked.has(chat) || userOpened.has(chat);
  const justOpenedByUser = () => Date.now() - openedAt < 3000;

  // Khung chat nhỏ là phần tử nhỏ nhất chứa cả danh sách tin (role=log) và ô nhập.
  function findChats() {
    const chats = new Map();
    document.querySelectorAll('[role="log"]').forEach((log) => {
      if (log.closest('[role="main"]')) return;
      let box = log.parentElement;
      while (box && box !== document.body && !box.querySelector('[role="textbox"]')) box = box.parentElement;
      if (!box || box === document.body) return;
      chats.set(box, log);
      if (known.has(box)) return;
      // Phân loại một lần khi khung vừa xuất hiện.
      known.add(box);
      if (justOpenedByUser()) {
        userOpened.add(box);
        box.setAttribute("data-react-ghost-open", "");
      }
    });
    return chats;
  }

  function createOverlay(chat) {
    const overlay = document.createElement("div");
    overlay.className = "react-ghost-overlay";
    overlay.style.cssText = "position:fixed;z-index:2147483000;display:flex;align-items:flex-end;justify-content:center;cursor:default;";

    const button = document.createElement("button");
    button.type = "button";
    button.style.cssText = "margin-bottom:8px;padding:8px 14px;border:0;border-radius:999px;background:#242526;color:#fff;font-size:12px;cursor:pointer;box-shadow:0 2px 8px rgba(0,0,0,.4);";
    button.textContent = language === "en" ? "Private reading · Tap to reply" : "Đang đọc ẩn · Bấm để trả lời";
    button.addEventListener("click", () => {
      unlocked.add(chat);
      chat.setAttribute("data-react-ghost-open", "");
      update();
      chat.querySelector('[role="textbox"]')?.focus();
    });
    overlay.appendChild(button);

    overlay.addEventListener("mousedown", (event) => event.preventDefault());
    // Vẫn cho cuộn xem tin trong khung.
    overlay.addEventListener("wheel", (event) => {
      const log = chat.querySelector('[role="log"]');
      let node = log && [log, ...log.querySelectorAll("div")].find((item) =>
        item.scrollHeight > item.clientHeight + 1 && /auto|scroll/.test(getComputedStyle(item).overflowY));
      for (let up = log?.parentElement; !node && up && chat.contains(up); up = up.parentElement) {
        if (up.scrollHeight > up.clientHeight + 1) node = up;
      }
      if (node) node.scrollTop += event.deltaY;
      event.preventDefault();
    }, { passive: false });

    document.body.appendChild(overlay);
    return overlay;
  }

  function removeOverlay(chat) {
    overlays.get(chat)?.remove();
    overlays.delete(chat);
  }

  function update() {
    // Trang /messages đánh dấu đã xem ngay khi mở đoạn chat nên không áp dụng.
    const chats = enabled && !location.pathname.startsWith("/messages") ? findChats() : new Map();
    for (const chat of overlays.keys()) {
      if (!chats.has(chat) || isOpen(chat)) removeOverlay(chat);
    }
    // Trạng thái để kiểm tra lỗi.
    document.documentElement.dataset.reactGhost = enabled ? `chats:${chats.size}` : "off";

    chats.forEach((log, chat) => {
      if (isOpen(chat)) {
        chat.removeAttribute("data-react-ghost-locked");
        return;
      }
      chat.setAttribute("data-react-ghost-locked", "");
      if (!overlays.has(chat)) overlays.set(chat, createOverlay(chat));
      if (chat.contains(document.activeElement)) document.activeElement.blur();

      // Che từ đầu danh sách tin đến đáy khung, chừa phần đầu để còn đóng hoặc thu nhỏ.
      const outer = chat.getBoundingClientRect();
      const top = Math.max(log.getBoundingClientRect().top, outer.top);
      Object.assign(overlays.get(chat).style, {
        left: `${outer.left}px`,
        top: `${top}px`,
        width: `${outer.width}px`,
        height: `${Math.max(outer.bottom - top, 0)}px`
      });
    });
  }

  function setEnabled(value) {
    enabled = Boolean(value);
    clearInterval(timer);
    if (enabled) timer = setInterval(update, 200);
    update();
  }

  // Chặn sự kiện focus trước khi Facebook nhận được (con trỏ vào bằng cách không gọi focus()).
  function blockFocus(event) {
    if (!enabled || location.pathname.startsWith("/messages")) return;
    const target = event.target;
    // Khi chuyển tab, sự kiện focus đến từ window hoặc document, không phải phần tử.
    if (!(target instanceof Element)) return;
    if (target.getAttribute?.("role") === "textbox"
      && !target.closest('[role="main"], [role="dialog"], [data-react-ghost-open]')
      && (!justOpenedByUser() || target.closest("[data-react-ghost-locked]"))) {
      event.stopImmediatePropagation();
      target.blur();
      return;
    }
    for (const chat of findChats().keys()) {
      if (chat.contains(event.target) && !isOpen(chat)) {
        event.stopImmediatePropagation();
        event.target.blur?.();
        return;
      }
    }
  }
  window.addEventListener("focus", blockFocus, true);
  window.addEventListener("focusin", blockFocus, true);

  // Rời khung sau khi trả lời thì khóa lại.
  document.addEventListener("pointerdown", (event) => {
    if (!enabled || event.target.closest?.(".react-ghost-overlay")) return;
    findChats().forEach((log, chat) => {
      if (!chat.contains(event.target) && !userOpened.has(chat)) {
        unlocked.delete(chat);
        chat.removeAttribute("data-react-ghost-open");
      }
    });
  }, true);

  // Ghi lại cú bấm có thể mở khung chat: danh bạ, danh sách tin nhắn, icon thu nhỏ, nút "Nhắn tin".
  function noteUserOpen(event) {
    if (!enabled || !event.isTrusted) return;
    if (event.type === "keydown" && event.key !== "Enter") return;
    const target = event.target;
    if (!(target instanceof Element) || target.closest(".react-ghost-overlay")) return;
    // Bấm bên trong khung chat đang mở (thu nhỏ, đóng…) không phải là mở khung.
    for (const chat of findChats().keys()) {
      if (chat.contains(target)) return;
    }
    // Trong bảng tin chỉ tính nút nhắn tin, để thích hay bình luận không bị hiểu là mở chat.
    const button = target.closest('[role="button"], [role="link"], a, button');
    const label = `${button?.getAttribute("aria-label") || ""} ${button?.textContent || ""}`;
    if (target.closest('[role="main"]') && !/nhắn tin|message/i.test(label.normalize("NFC"))) return;
    openedAt = Date.now();
    document.documentElement.dataset.reactGhostOpened = String(openedAt);
  }
  window.addEventListener("pointerdown", noteUserOpen, true);
  window.addEventListener("keydown", noteUserOpen, true);

  chrome.storage.local.get({ ghostChatEnabled: false, uiLanguage: "vi" }, (data) => {
    language = data.uiLanguage;
    setEnabled(data.ghostChatEnabled);
  });
  chrome.storage.onChanged.addListener((changes, area) => {
    if (area !== "local") return;
    if (changes.uiLanguage) {
      language = changes.uiLanguage.newValue;
      [...overlays.keys()].forEach(removeOverlay);
      update();
    }
    if (changes.ghostChatEnabled) setEnabled(changes.ghostChatEnabled.newValue);
  });
})();
