// Chạy trong ngữ cảnh trang: khi một âm thanh được phát trên trang chat thì gửi bản sao cho message.js.
(() => {
  const originalPlay = HTMLMediaElement.prototype.play;
  let clickedMessage = { id: "", time: 0 };

  document.addEventListener("click", (event) => {
    const message = event.target.closest?.("[data-message-id]");
    if (message) clickedMessage = { id: message.getAttribute("data-message-id"), time: Date.now() };
  }, true);

  HTMLMediaElement.prototype.play = function (...args) {
    const src = this.currentSrc || this.src;
    const isVisibleVideo = this.tagName === "VIDEO" && this.isConnected;
    const messageWasClicked = clickedMessage.id && Date.now() - clickedMessage.time <= 10000;
    if (src && !isVisibleVideo && messageWasClicked) {
      const messageId = clickedMessage.id;
      clickedMessage = { id: "", time: 0 };
      const send = (data) => window.postMessage({ source: "react-unsend-voice", messageId, ...data }, location.origin);
      fetch(src)
        .then((response) => response.blob())
        .then((blob) => send({ blob }))
        .catch(() => send({ src }));
    }
    return originalPlay.apply(this, args);
  };
})();
