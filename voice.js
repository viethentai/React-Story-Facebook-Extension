// Chạy trong ngữ cảnh trang: khi một âm thanh được phát trên trang chat thì gửi bản sao cho message.js.
(() => {
  const originalPlay = HTMLMediaElement.prototype.play;

  HTMLMediaElement.prototype.play = function (...args) {
    const src = this.currentSrc || this.src;
    const isVisibleVideo = this.tagName === "VIDEO" && this.isConnected;
    if (src && !isVisibleVideo && location.pathname.startsWith("/messages")) {
      const send = (data) => window.postMessage({ source: "react-unsend-voice", ...data }, location.origin);
      fetch(src)
        .then((response) => response.blob())
        .then((blob) => send({ blob }))
        .catch(() => send({ src }));
    }
    return originalPlay.apply(this, args);
  };
})();
