// Chạy trong ngữ cảnh trang: chặn Facebook tự đưa con trỏ vào khung chat nhỏ đang đọc ẩn.
(() => {
  const originalFocus = HTMLElement.prototype.focus;

  function isLockedChatBox(element) {
    const state = document.documentElement.dataset.reactGhost;
    if (!state || state === "off" || location.pathname.startsWith("/messages")) return false;
    // Không đợi danh sách tin: khung vừa bật có thể kích hoạt ô nhập trước khi tin tải xong.
    // Ô nhập của khung chat nhỏ nằm ngoài bảng tin và không thuộc hộp thoại.
    return element.getAttribute("role") === "textbox"
      && !element.closest('[role="main"], [role="dialog"], [data-react-ghost-open]');
  }

  HTMLElement.prototype.focus = function (...args) {
    if (isLockedChatBox(this)) return undefined;
    return originalFocus.apply(this, args);
  };
})();
