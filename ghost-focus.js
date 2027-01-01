// Chạy trong ngữ cảnh trang: chặn Facebook tự đưa con trỏ vào khung chat nhỏ đang đọc ẩn.
(() => {
  const originalFocus = HTMLElement.prototype.focus;

  function isLockedChatBox(element) {
    const state = document.documentElement.dataset.reactGhost;
    if (!state || state === "off" || location.pathname.startsWith("/messages")) return false;
    if (element.getAttribute("role") !== "textbox" || element.closest('[role="main"], [data-react-ghost-open]')) return false;
    for (let box = element.parentElement; box && box !== document.body; box = box.parentElement) {
      if (box.querySelector('[role="log"]')) return true;
    }
    return false;
  }

  HTMLElement.prototype.focus = function (...args) {
    if (isLockedChatBox(this)) return undefined;
    return originalFocus.apply(this, args);
  };
})();
