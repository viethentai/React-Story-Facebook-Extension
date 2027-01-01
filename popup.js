const FACEBOOK_ORIGIN = "https://www.facebook.com/";
const RECENT_EMOJIS_LIMIT = 12;
const AUDIO_DB_NAME = "popup-media-db";
const AUDIO_STORE_NAME = "tracks";
const AUDIO_STATE_KEY = "audioPlaybackState";
const LANGUAGE_KEY = "uiLanguage";
const ACTIVE_TAB_KEY = "activePopupTab";
const ENGLISH = {
  "Chế độ đọc ẩn": "Private reading", "Khóa khung chat tự bật lên khi có tin mới để bạn đọc mà không bấm nhầm. Bấm trả lời hoặc bấm vào khung thì người kia sẽ thấy đã xem. Tự mở khung hoặc mở lại từ icon thu nhỏ cũng bị tính đã xem.": "Locks chats that pop up on a new message so you can read without clicking by accident. Replying or clicking inside the chat shows it as seen. Opening a chat yourself, including from its minimized icon, also marks it as seen.",
  "Chống thu hồi tin nhắn": "Anti-unsend", "Xem lại tin người khác đã thu hồi.": "Keep seeing messages other people unsent.", "Chỉ lưu tin đã hiện khi đang mở đoạn chat, ở trang tin nhắn hoặc khung chat nhỏ. Đóng hoặc tải lại tab là mất. Tin thoại phải bấm nghe trước khi bị thu hồi thì mới lưu được âm thanh.": "Only keeps messages shown while the chat is open, on the Messages page or in a floating chat. Closing or reloading the tab erases them. Voice audio is only saved if you play it before it is unsent.",
  "Nâng cao": "Advanced", "Khôi phục mặc định": "Restore defaults", "Đã khôi phục từ khóa mặc định.": "Default keywords restored.",
  "Chặn báo \"đã xem\" Story": "Block Story \"seen\" reports", "Người đăng sẽ không thấy bạn trong danh sách đã xem.": "The poster will not see you in the viewer list.",
  "Đang bật": "On", "Đã tắt": "Off", "Request đã chặn": "Blocked requests", "Đặt lại": "Reset", "Từ khóa / doc_id cần chặn (mỗi dòng 1 mục)": "Keywords / doc_id to block (one per line)", "Lưu từ khóa": "Save keywords",
  "Thả cảm xúc, trả lời hoặc bấm sticker thì chủ story vẫn thấy.": "Reactions, replies and sticker taps are still visible to the poster.",
  "Story & Chat Toolkit": "Story & Chat Toolkit",
  "Chẩn đoán request chat": "Chat request diagnostics", "Bật trước khi mở khung chat, tắt sau khi lấy log. Chỉ lưu tên request hoặc pathname, doc_id và loại kết nối.": "Turn on before opening a chat and turn off after capture. Only request names or paths, doc_ids, and transport type are saved.", "Chưa ghi nhận request nào.": "No requests captured yet.", "Xóa danh sách": "Clear list",
  "Trạng thái tab hiện tại": "Current tab status", "Đang kiểm tra": "Checking", "Chưa xác định": "Unknown",
  "Tải lại tab Story": "Reload the Story tab",
  "Facebook · Story": "Facebook · Story", "Facebook · Messages": "Facebook · Messages", "Facebook · Trang chủ": "Facebook · Home",
  "Trang chat Facebook": "Facebook chat page", "Chống thu hồi tin nhắn đang bật.": "Anti-unsend is on.", "Chống thu hồi tin nhắn đang tắt.": "Anti-unsend is off.", "Chức năng chat nằm trong tab Message.": "Chat tools are in the Message tab.", "Trang Facebook": "Facebook page", "Mở Story hoặc trang chat để dùng công cụ.": "Open a Story or chat page to use the tools.",
  "Messenger": "Messenger", "Chặn báo đã xem đang bật.": "Seen blocking is on.", "Chặn báo đã xem đang tắt.": "Seen blocking is off.", "Trang không được hỗ trợ": "Unsupported page", "Mở Facebook để dùng extension.": "Open Facebook to use the extension.",
  "Tab": "Tab", "Cài đặt": "Settings", "Làm mới": "Refresh",
  "Tìm emoji hoặc dán trực tiếp ký tự…": "Find an emoji or paste a character…", "Gần đây": "Recent", "Kho emoji": "Emoji library",
  "Chọn một emoji để gửi reaction cho story đang mở.": "Choose an emoji to react to the open story.",
  "Ngôn ngữ": "Language", "Chọn ngôn ngữ hiển thị cho tiện ích.": "Choose the extension display language.",
  "Hiện nút nổi trên Facebook": "Show floating button on Facebook", "Bật để dùng bảng emoji trực tiếp trong giao diện story.": "Enable the emoji panel directly in the story interface.",
  "Chế độ sáng/tối": "Light/dark mode", "Đang tự động đồng bộ theo giao diện web.": "Automatically follows the website appearance.", "Giao diện: Tự động": "Appearance: Auto",
  "Nhạc nền": "Background music", "Thêm nhiều bài hát và phát các định dạng mà trình duyệt hỗ trợ.": "Add songs and play formats supported by the browser.", "Thêm bài hát": "Add songs", "Xóa playlist": "Clear playlist",
  "Đang phát": "Now playing", "0 bài": "0 tracks", "Chưa có bài hát nào.": "No songs yet.", "Lùi": "Previous", "Phát": "Play", "Tạm dừng": "Pause", "Tới": "Next", "Âm lượng": "Volume", "Playlist đang trống.": "The playlist is empty.", "Mở Facebook Story": "Open Facebook Story",
  "Không thể tải danh sách emoji.": "Could not load the emoji list.", "Tab story đã sẵn sàng. Chọn emoji để gửi reaction.": "Story tab is ready. Choose an emoji to react.", "Bạn đang ở Facebook nhưng chưa mở story.": "You are on Facebook, but no story is open.", "Thả cảm xúc chỉ dùng được khi đang mở Facebook Story.": "Reactions only work while a Facebook Story is open.",
  "Giao diện: Dark": "Appearance: Dark", "Đang khóa popup ở dark mode.": "Popup is locked to dark mode.", "Giao diện: Light": "Appearance: Light", "Đang khóa popup ở light mode.": "Popup is locked to light mode.",
  "Không tìm thấy tab": "No tab found", "Không có URL hoạt động": "No active URL", "Sẵn sàng gửi reaction": "Ready to react", "Đang ở Facebook": "On Facebook", "Hãy mở một story": "Open a story", "Sai ngữ cảnh": "Wrong context",
  "Không có emoji phù hợp với từ khóa hiện tại.": "No emoji matches the current search.", "Các emoji bạn dùng gần đây sẽ hiện ở đây.": "Your recently used emoji will appear here.",
  "Mở một Facebook Story trước khi gửi reaction.": "Open a Facebook Story before sending a reaction.", "Không tìm thấy tab đang hoạt động.": "Could not find the active tab.", "Không thể kết nối với tab này. Hãy mở Facebook Story và tải lại trang.": "Could not connect to this tab. Open a Facebook Story and reload the page.", "Tab không trả về phản hồi hợp lệ.": "The tab did not return a valid response.",
  "Không tìm thấy dữ liệu story hiện tại. Hãy tải lại trang story rồi thử lại.": "Could not find the current story data. Reload the story page and try again.", "Không thể gửi reaction.": "Could not send the reaction.", "Tab hiện tại chưa sẵn sàng hoặc Facebook từ chối yêu cầu.": "The current tab is not ready or Facebook rejected the request.",
  "File nhạc này không phát được trong Chromium. Hãy thử định dạng khác.": "This audio file cannot be played in Chromium. Try another format.", "Không tìm thấy file nhạc hợp lệ để thêm.": "No valid audio files were found to add.", "Đã xóa toàn bộ playlist nhạc.": "The music playlist has been cleared.", "Playlist và lịch sử phát được lưu cục bộ sau khi reload popup.": "The playlist and playback history are stored locally after the popup reloads.",
  "Đã lưu cài đặt. Mở Facebook để áp dụng giao diện nổi.": "Settings saved. Open Facebook to apply the floating interface.", "Đã bật giao diện nổi trên trang Facebook.": "Floating interface enabled on Facebook.", "Đã tắt giao diện nổi trên trang Facebook.": "Floating interface disabled on Facebook.", "Đã lưu cài đặt, nhưng tab hiện tại chưa nhận được lệnh. Hãy tải lại trang Facebook.": "Settings saved, but the current tab did not receive the command. Reload Facebook."
};

const state = {
  activeTab: null,
  allEmojis: [],
  filteredEmojis: [],
  recentEmojis: [],
  isOnFacebook: false,
  isOnStory: false,
  isOnMessages: false,
  isPageConnected: false,
  stealthEnabled: true,
  antiUnsendEnabled: false,
  isPopupBusy: false,
  pageTheme: "light",
  effectiveTheme: "light",
  themePreference: "auto",
  lastPageTheme: "",
  audioTracks: [],
  currentTrackIndex: -1,
  isAudioPlaying: false,
  audioVolume: 1,
  audioDuration: 0,
  audioPosition: 0,
  audioRestoreState: null,
  language: "vi"
};

const elements = {};

document.addEventListener("DOMContentLoaded", () => {
  document.addEventListener("contextmenu", (event) => {
    event.preventDefault();
  });

  cacheElements();
  // Áp giao diện đã lưu ngay để popup tối không nháy nền sáng.
  const themeReady = loadTheme();
  bindTabs();
  restoreActiveTab();
  bindActions();
  bindStealth();
  bindAntiUnsend();
  bindGhostChat();
  bindThemeSync();

  renderPageState();
  renderRecentEmojis();
  renderEmojiGrid();
  updateControls();

  requestAnimationFrame(() => {
    setTimeout(() => initializePopupData(themeReady), 0);
  });
});

async function initializePopupData(themeReady) {
  await themeReady;
  // Dọn ảnh nền popup của phiên bản cũ.
  await chrome.storage.local.remove("popupBackground");
  await loadLanguage();
  await Promise.all([loadEmojis(), loadSettings(), refreshActiveTabState()]);
  renderRecentEmojis();
  renderEmojiGrid();
}

function cacheElements() {
  elements.tabs = document.querySelectorAll(".tab");
  elements.contents = document.querySelectorAll(".content");
  elements.grid = document.getElementById("emoji-grid");
  elements.recentList = document.getElementById("recent-list");
  elements.search = document.getElementById("emoji-search");
  elements.message = document.getElementById("message");
  elements.toggle = document.getElementById("toggle-ui");
  elements.pageStatus = document.getElementById("page-status");
  elements.pageStatusLabel = document.getElementById("page-status-label");
  elements.refreshStatus = document.getElementById("refresh-status");
  elements.openStory = document.getElementById("open-story");
  elements.themeModeToggle = document.getElementById("theme-mode-toggle");
  elements.themeModeHelp = document.getElementById("theme-mode-help");
  elements.audioFile = document.getElementById("audio-file");
  elements.addAudio = document.getElementById("add-audio");
  elements.clearAudio = document.getElementById("clear-audio");
  elements.audioPlayer = document.getElementById("audio-player");
  elements.audioList = document.getElementById("audio-list");
  elements.audioCurrent = document.getElementById("audio-current");
  elements.audioPlay = document.getElementById("audio-play");
  elements.audioPrev = document.getElementById("audio-prev");
  elements.audioNext = document.getElementById("audio-next");
  elements.audioHelp = document.getElementById("audio-help");
  elements.audioCount = document.getElementById("audio-count");
  elements.audioProgress = document.getElementById("audio-progress");
  elements.audioCurrentTime = document.getElementById("audio-current-time");
  elements.audioDuration = document.getElementById("audio-duration");
  elements.audioVolume = document.getElementById("audio-volume");
  elements.audioVolumeValue = document.getElementById("audio-volume-value");
  elements.languageSelect = document.getElementById("language-select");
  elements.languagePicker = document.querySelector(".language-picker");
  elements.languageMenu = document.getElementById("language-menu");
  elements.languageOptions = document.querySelectorAll(".language-option");
}

function t(value) {
  if (state.language !== "en") return value;
  let translated = ENGLISH[value] || value;
  return translated
    .replace(/^Đã thêm (\d+) bài hát vào playlist\.$/, "Added $1 songs to the playlist.")
    .replace(/^Đang gửi (.+)\.\.\.$/, "Sending $1...")
    .replace(/^Đã gửi reaction (.+) tới story hiện tại\.$/, "Sent reaction $1 to the current story.")
    .replace(/^Gửi lại (.+)$/, "Send $1 again")
    .replace(/^Đang tự động đồng bộ theo giao diện web \((.+)\)\.$/, "Automatically follows the website appearance ($1).")
    .replace(/^Đã lưu (\d+) từ khóa\.$/, "Saved $1 keywords.")
    .replace(/^(\d+) bài$/, "$1 tracks");
}

async function loadLanguage() {
  const data = await chrome.storage.local.get({ [LANGUAGE_KEY]: "vi" });
  state.language = data[LANGUAGE_KEY] === "en" ? "en" : "vi";
  document.documentElement.lang = state.language;
  elements.languageSelect.textContent = state.language === "en" ? "English" : "Tiếng Việt";
  elements.languageOptions.forEach((option) => {
    option.classList.toggle("active", option.dataset.language === state.language);
    option.setAttribute("aria-selected", String(option.dataset.language === state.language));
  });
  translateStaticContent();
}

function translateStaticContent() {
  if (state.language !== "en") return;
  const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
  const nodes = [];
  while (walker.nextNode()) nodes.push(walker.currentNode);
  nodes.forEach((node) => {
    const original = node.nodeValue.trim();
    if (original && ENGLISH[original]) node.nodeValue = node.nodeValue.replace(original, ENGLISH[original]);
  });
  elements.search.placeholder = t(elements.search.placeholder);
}

function bindTabs() {
  elements.tabs.forEach((tab) => {
    tab.addEventListener("click", () => {
      elements.tabs.forEach((item) => item.classList.remove("active"));
      elements.contents.forEach((item) => item.classList.remove("active"));
      tab.classList.add("active");
      document.getElementById(tab.dataset.target).classList.add("active");
      sessionStorage.setItem(ACTIVE_TAB_KEY, tab.dataset.target);
    });
  });
}

function restoreActiveTab() {
  const savedTabId = sessionStorage.getItem(ACTIVE_TAB_KEY);
  const savedTab = savedTabId ? document.querySelector(`.tab[data-target="${savedTabId}"]`) : null;
  const targetTab = savedTab || elements.tabs[0];
  if (!targetTab) {
    return;
  }

  elements.tabs.forEach((tab) => tab.classList.toggle("active", tab === targetTab));
  elements.contents.forEach((content) => content.classList.toggle("active", content.id === targetTab.dataset.target));
}

function bindActions() {
  elements.languageSelect.addEventListener("click", () => {
    const isOpen = elements.languagePicker.classList.toggle("is-open");
    elements.languageSelect.setAttribute("aria-expanded", String(isOpen));
  });

  elements.languageOptions.forEach((option) => {
    option.addEventListener("click", async () => {
      const nextLanguage = option.dataset.language === "en" ? "en" : "vi";
      elements.languagePicker.classList.remove("is-open");
      elements.languageSelect.setAttribute("aria-expanded", "false");

      if (nextLanguage === state.language) {
        return;
      }

      state.language = nextLanguage;
      await chrome.storage.local.set({ [LANGUAGE_KEY]: state.language });
      const activeTab = document.querySelector(".tab.active");
      if (activeTab?.dataset.target) {
        sessionStorage.setItem(ACTIVE_TAB_KEY, activeTab.dataset.target);
      }
      window.location.reload();
    });
  });

  document.addEventListener("click", (event) => {
    if (!elements.languagePicker.contains(event.target)) {
      elements.languagePicker.classList.remove("is-open");
      elements.languageSelect.setAttribute("aria-expanded", "false");
    }
  });

  elements.search.addEventListener("input", () => {
    filterEmojis(elements.search.value);
    renderEmojiGrid();
  });

  elements.refreshStatus.addEventListener("click", async () => {
    await refreshActiveTabState(true);
  });

  elements.toggle.addEventListener("change", async () => {
    const enabled = elements.toggle.checked;
    chrome.storage.local.set({ showInPageUI: enabled });

    if (!state.isOnFacebook) {
      setMessage("Đã lưu cài đặt. Mở Facebook để áp dụng giao diện nổi.", "warning");
      return;
    }

    const response = await sendCommand("TOGGLE_UI", enabled);
    if (response?.status === "ok") {
      setMessage(
        enabled
          ? "Đã bật giao diện nổi trên trang Facebook."
          : "Đã tắt giao diện nổi trên trang Facebook.",
        "success"
      );
    } else {
      setMessage("Đã lưu cài đặt, nhưng tab hiện tại chưa nhận được lệnh. Hãy tải lại trang Facebook.", "warning");
    }
  });

  elements.openStory.addEventListener("click", () => {
    chrome.tabs.create({ url: `${FACEBOOK_ORIGIN}stories/` });
  });

  elements.themeModeToggle.addEventListener("click", async () => {
    state.themePreference = getNextThemePreference(state.themePreference);
    await chrome.storage.local.set({ themePreference: state.themePreference });
    await refreshPageTheme();
    updateThemeModeUI();
    applyEffectiveTheme();
  });

  elements.addAudio.addEventListener("click", () => {
    elements.audioFile.click();
  });

  elements.audioFile.addEventListener("change", async (event) => {
    const files = Array.from(event.target.files || []);
    if (files.length === 0) {
      return;
    }

    await addAudioFiles(files);
    event.target.value = "";
  });

  elements.clearAudio.addEventListener("click", async () => {
    await clearAudioPlaylist();
  });

  elements.audioPlay.addEventListener("click", async () => {
    if (state.audioTracks.length === 0) {
      return;
    }

    if (state.currentTrackIndex < 0) {
      await selectTrack(0, true);
      return;
    }

    if (state.isAudioPlaying) {
      elements.audioPlayer.pause();
    } else {
      await elements.audioPlayer.play().catch(() => {
        setMessage("File nhạc này không phát được trong Chromium. Hãy thử định dạng khác.", "error");
      });
    }
  });

  elements.audioPrev.addEventListener("click", async () => {
    if (state.audioTracks.length === 0) {
      return;
    }

    const nextIndex = state.currentTrackIndex <= 0 ? state.audioTracks.length - 1 : state.currentTrackIndex - 1;
    await selectTrack(nextIndex, true);
  });

  elements.audioNext.addEventListener("click", async () => {
    if (state.audioTracks.length === 0) {
      return;
    }

    const nextIndex = state.currentTrackIndex >= state.audioTracks.length - 1 ? 0 : state.currentTrackIndex + 1;
    await selectTrack(nextIndex, true);
  });

  elements.audioPlayer.addEventListener("play", () => {
    state.isAudioPlaying = true;
    updateAudioUI();
    persistAudioPlaybackState();
  });

  elements.audioPlayer.addEventListener("pause", () => {
    state.isAudioPlaying = false;
    updateAudioUI();
    persistAudioPlaybackState();
  });

  elements.audioPlayer.addEventListener("ended", async () => {
    state.audioPosition = 0;
    persistAudioPlaybackState();
    if (state.audioTracks.length === 0) {
      return;
    }

    const nextIndex = state.currentTrackIndex >= state.audioTracks.length - 1 ? 0 : state.currentTrackIndex + 1;
    await selectTrack(nextIndex, true);
  });

  elements.audioPlayer.addEventListener("error", () => {
    setMessage("File nhạc này không phát được trong Chromium. Hãy thử định dạng khác.", "error");
  });

  elements.audioPlayer.addEventListener("loadedmetadata", () => {
    state.audioDuration = Number.isFinite(elements.audioPlayer.duration) ? elements.audioPlayer.duration : 0;

    if (state.audioRestoreState && state.audioRestoreState.trackId === state.audioTracks[state.currentTrackIndex]?.id) {
      const safeTime = Math.min(state.audioRestoreState.position || 0, Math.max(state.audioDuration - 0.25, 0));
      elements.audioPlayer.currentTime = safeTime;
      state.audioPosition = safeTime;
      const shouldResumePlayback = state.audioRestoreState.wasPlaying;
      state.audioRestoreState = null;

      if (shouldResumePlayback) {
        elements.audioPlayer.play().catch(() => {
          state.isAudioPlaying = false;
          updateAudioUI();
        });
      }
    }

    updateAudioUI();
  });

  elements.audioPlayer.addEventListener("timeupdate", () => {
    state.audioPosition = Number.isFinite(elements.audioPlayer.currentTime) ? elements.audioPlayer.currentTime : 0;
    state.audioDuration = Number.isFinite(elements.audioPlayer.duration) ? elements.audioPlayer.duration : 0;
    updateAudioProgressUI();
    persistAudioPlaybackState();
  });

  elements.audioProgress.addEventListener("input", () => {
    const duration = Number.isFinite(elements.audioPlayer.duration) ? elements.audioPlayer.duration : 0;
    const progress = Number(elements.audioProgress.value) / 100;
    state.audioPosition = duration * progress;
    updateAudioProgressUI();
  });

  elements.audioProgress.addEventListener("change", () => {
    const duration = Number.isFinite(elements.audioPlayer.duration) ? elements.audioPlayer.duration : 0;
    if (duration <= 0) {
      return;
    }

    const progress = Number(elements.audioProgress.value) / 100;
    const nextTime = duration * progress;
    elements.audioPlayer.currentTime = nextTime;
    state.audioPosition = nextTime;
    persistAudioPlaybackState();
    updateAudioProgressUI();
  });

  elements.audioVolume.addEventListener("input", async () => {
    state.audioVolume = Number(elements.audioVolume.value) / 100;
    elements.audioPlayer.volume = state.audioVolume;
    updateAudioVolumeUI();
    await persistAudioPlaybackState();
  });

  window.addEventListener("beforeunload", () => {
    persistAudioPlaybackState();
  });
}

const STEALTH_DEFAULTS = {
  stealthEnabled: true,
  stealthKeywords: ["storiesUpdateSeenStateMutation", "updateStorySeenState", "storySeenState", "StorySeen"],
  stealthBlockedCount: 0,
  stealthDiagnosticsEnabled: false,
  stealthRequestDiagnostics: []
};

async function bindStealth() {
  const toggle = document.getElementById("stealth-toggle");
  const badge = document.getElementById("stealth-badge");
  const count = document.getElementById("stealth-count");
  const keywords = document.getElementById("stealth-keywords");
  const saved = document.getElementById("stealth-saved");
  const diagnosticsToggle = document.getElementById("stealth-diagnostics-toggle");
  const diagnosticsOutput = document.getElementById("stealth-diagnostics-output");
  const renderDiagnostics = (items) => {
    diagnosticsOutput.value = (Array.isArray(items) ? items : [])
      .map((item) => `${item.name}${item.docId ? ` | ${item.docId}` : ""} | ${item.transport || "graphql"}`)
      .join("\n");
  };
  const showEnabled = (enabled) => {
    badge.textContent = t(enabled ? "Đang bật" : "Đã tắt");
    badge.className = `status-pill ${enabled ? "ready" : ""}`;
  };

  toggle.addEventListener("change", () => {
    chrome.storage.local.set({ stealthEnabled: toggle.checked });
    showEnabled(toggle.checked);
  });
  diagnosticsToggle.addEventListener("change", async () => {
    if (diagnosticsToggle.checked) {
      await chrome.storage.local.set({ stealthRequestDiagnostics: [] });
      renderDiagnostics([]);
    }
    await chrome.storage.local.set({ stealthDiagnosticsEnabled: diagnosticsToggle.checked });
  });
  document.getElementById("stealth-diagnostics-clear").addEventListener("click", async () => {
    await chrome.storage.local.set({ stealthRequestDiagnostics: [] });
    renderDiagnostics([]);
  });
  document.getElementById("stealth-reset").addEventListener("click", () => {
    chrome.storage.local.set({ stealthBlockedCount: 0 });
  });
  document.getElementById("stealth-save").addEventListener("click", async () => {
    const list = keywords.value.split(/\r?\n/).map((line) => line.trim()).filter(Boolean);
    await chrome.storage.local.set({ stealthKeywords: list });
    saved.textContent = t(`Đã lưu ${list.length} từ khóa.`);
    setTimeout(() => { saved.textContent = ""; }, 2000);
  });
  document.getElementById("stealth-restore").addEventListener("click", async () => {
    const list = STEALTH_DEFAULTS.stealthKeywords;
    await chrome.storage.local.set({ stealthKeywords: list });
    keywords.value = list.join("\n");
    saved.textContent = t("Đã khôi phục từ khóa mặc định.");
    setTimeout(() => { saved.textContent = ""; }, 2000);
  });
  chrome.storage.onChanged.addListener((changes, area) => {
    if (area !== "local") return;
    if (changes.stealthBlockedCount) count.textContent = String(changes.stealthBlockedCount.newValue || 0);
    if (changes.stealthRequestDiagnostics) renderDiagnostics(changes.stealthRequestDiagnostics.newValue);
    if (changes.stealthDiagnosticsEnabled) diagnosticsToggle.checked = Boolean(changes.stealthDiagnosticsEnabled.newValue);
  });

  const data = await chrome.storage.local.get(STEALTH_DEFAULTS);
  toggle.checked = Boolean(data.stealthEnabled);
  diagnosticsToggle.checked = Boolean(data.stealthDiagnosticsEnabled);
  renderDiagnostics(data.stealthRequestDiagnostics);
  count.textContent = String(data.stealthBlockedCount || 0);
  keywords.value = data.stealthKeywords.join("\n");
  showEnabled(toggle.checked);
}

async function bindAntiUnsend() {
  const toggle = document.getElementById("unsend-toggle");
  toggle.addEventListener("change", () => {
    chrome.storage.local.set({ antiUnsendEnabled: toggle.checked });
  });
  const data = await chrome.storage.local.get({ antiUnsendEnabled: false });
  toggle.checked = Boolean(data.antiUnsendEnabled);
}

async function bindGhostChat() {
  const toggle = document.getElementById("ghost-toggle");
  toggle.addEventListener("change", () => {
    chrome.storage.local.set({ ghostChatEnabled: toggle.checked });
  });
  const data = await chrome.storage.local.get({ ghostChatEnabled: false });
  toggle.checked = Boolean(data.ghostChatEnabled);
}

function bindThemeSync() {
  chrome.tabs.onActivated.addListener(() => {
    refreshActiveTabState();
  });

  chrome.tabs.onUpdated.addListener((tabId, changeInfo, tab) => {
    if (!state.activeTab?.id || tabId !== state.activeTab.id) {
      return;
    }

    if (changeInfo.status === "complete" || typeof changeInfo.url === "string") {
      refreshActiveTabState();
    }
  });

  window.addEventListener("focus", () => {
    refreshActiveTabState();
  });

  document.addEventListener("visibilitychange", () => {
    if (!document.hidden) {
      refreshActiveTabState();
    }
  });
}

async function loadEmojis() {
  try {
    const response = await fetch("db/emoji.json");
    const emojis = await response.json();
    state.allEmojis = Array.isArray(emojis) ? emojis : [];
    state.filteredEmojis = [...state.allEmojis];
    updateControls();
  } catch (error) {
    state.allEmojis = [];
    state.filteredEmojis = [];
    setMessage("Không thể tải danh sách emoji.", "error");
    updateControls();
  }
}

async function loadTheme() {
  // Phải đọc xong trước mọi lần áp giao diện, nếu không lựa chọn "Dark" bị bỏ qua.
  const data = await chrome.storage.local.get({ themePreference: "auto", lastPageTheme: "" });
  state.themePreference = normalizeThemePreference(data.themePreference);
  state.lastPageTheme = data.lastPageTheme;
  state.pageTheme = getFallbackTheme();
  state.effectiveTheme = state.themePreference === "auto" ? state.pageTheme : state.themePreference;
  applyEffectiveTheme();
  updateThemeModeUI();
}

function getFallbackTheme() {
  if (state.lastPageTheme) return state.lastPageTheme;
  return window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
}

async function loadSettings() {
  const data = await chrome.storage.local.get({
    showInPageUI: true,
    recentEmojis: [],
    [AUDIO_STATE_KEY]: null
  });
  elements.toggle.checked = Boolean(data.showInPageUI);
  state.recentEmojis = Array.isArray(data.recentEmojis) ? data.recentEmojis.slice(0, RECENT_EMOJIS_LIMIT) : [];
  state.audioRestoreState = normalizeAudioPlaybackState(data[AUDIO_STATE_KEY]);
  state.audioVolume = state.audioRestoreState?.volume ?? 1;
  await loadAudioTracks();
  applyAudioVolume();
  updateAudioUI();
  await restoreAudioPlaybackState();
  void hydrateMissingArtwork();
}

async function refreshActiveTabState(showMessage = false) {
  const [tab] = await chrome.tabs.query({ active: true, currentWindow: true });
  state.activeTab = tab || null;
  let url = null;
  try {
    url = tab?.url ? new URL(tab.url) : null;
  } catch (error) {
    url = null;
  }
  const hostname = url?.hostname.toLowerCase() || "";
  state.isOnFacebook = hostname === "facebook.com" || hostname.endsWith(".facebook.com");
  state.isOnStory = url?.protocol === "https:" && hostname === "www.facebook.com" && /^\/stories(?:\/|$)/.test(url.pathname);
  state.isOnMessages = state.isOnFacebook && url.pathname.startsWith("/messages");
  const storedFeatures = await chrome.storage.local.get({ stealthEnabled: true, antiUnsendEnabled: false });
  state.stealthEnabled = Boolean(storedFeatures.stealthEnabled);
  state.antiUnsendEnabled = Boolean(storedFeatures.antiUnsendEnabled);

  const context = await refreshPageTheme();
  state.isPageConnected = context?.status === "ok";
  updateThemeModeUI();
  applyEffectiveTheme();
  renderPageState();
  updateControls();

  if (showMessage) {
    if (state.isOnStory && state.isPageConnected) {
      setMessage("Tab story đã sẵn sàng. Chọn emoji để gửi reaction.", "success");
    } else if (state.isOnStory) {
      setMessage("Không thể kết nối với tab này. Hãy mở Facebook Story và tải lại trang.", "warning");
    } else if (state.isOnFacebook) {
      setMessage(state.isOnMessages ? "Chức năng chat nằm trong tab Message." : "Bạn đang ở Facebook nhưng chưa mở story.", "warning");
    } else {
      setMessage("Thả cảm xúc chỉ dùng được khi đang mở Facebook Story.", "warning");
    }
  }
}

async function refreshPageTheme() {
  const context = state.isOnFacebook ? await sendCommand("GET_PAGE_CONTEXT") : null;
  if (context?.theme === "dark" || context?.theme === "light") {
    state.pageTheme = context.theme;
    state.lastPageTheme = context.theme;
    await chrome.storage.local.set({ lastPageTheme: context.theme });
  } else {
    state.pageTheme = getFallbackTheme();
  }

  state.effectiveTheme = state.themePreference === "auto" ? state.pageTheme : state.themePreference;
  return context;
}

function applyEffectiveTheme() {
  document.body.dataset.pageTheme = state.effectiveTheme;
}

function updateThemeModeUI() {
  const mapping = {
    auto: {
      button: "Giao diện: Tự động",
      help: "Đang tự động đồng bộ theo giao diện web."
    },
    dark: {
      button: "Giao diện: Dark",
      help: "Đang khóa popup ở dark mode."
    },
    light: {
      button: "Giao diện: Light",
      help: "Đang khóa popup ở light mode."
    }
  };

  const current = mapping[state.themePreference] || mapping.auto;
  elements.themeModeToggle.textContent = t(current.button);
  elements.themeModeHelp.textContent = state.themePreference === "auto"
    ? t(`Đang tự động đồng bộ theo giao diện web (${state.pageTheme}).`)
    : t(current.help);
}

async function loadAudioTracks() {
  state.audioTracks = await getAllAudioTracks();
  const restoreTrackId = state.audioRestoreState?.trackId || "";
  const restoredIndex = restoreTrackId
    ? state.audioTracks.findIndex((track) => track.id === restoreTrackId)
    : -1;
  state.currentTrackIndex = restoredIndex >= 0 ? restoredIndex : (state.audioTracks.length > 0 ? 0 : -1);
  state.isAudioPlaying = false;
  state.audioDuration = 0;
  state.audioPosition = 0;
}

async function hydrateMissingArtwork(forceRefresh = false) {
  let changed = false;
  let refreshedCount = 0;

  for (const track of state.audioTracks) {
    if ((!forceRefresh && track.artwork) || !track.data) {
      continue;
    }

    const artwork = await extractAudioArtworkFromDataUrl(track.data);
    if (!artwork && !forceRefresh) {
      continue;
    }

    track.artwork = artwork || "";
    await saveAudioTrack(track);
    changed = true;
    if (artwork) {
      refreshedCount += 1;
    }
  }

  if (changed) {
    state.audioTracks = await getAllAudioTracks();
  }

  return refreshedCount;
}

function normalizeThemePreference(value) {
  return value === "dark" || value === "light" ? value : "auto";
}

function getNextThemePreference(current) {
  if (current === "auto") {
    return "dark";
  }

  if (current === "dark") {
    return "light";
  }

  return "auto";
}

function readFileAsDataUrl(file) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(String(reader.result || ""));
    reader.onerror = () => reject(new Error("Không thể đọc file ảnh."));
    reader.readAsDataURL(file);
  });
}

async function addAudioFiles(files) {
  const validFiles = files.filter((file) => file.type.startsWith("audio/") || /\.(mp3|wav|ogg|oga|m4a|aac|flac|webm)$/i.test(file.name));
  if (validFiles.length === 0) {
    setMessage("Không tìm thấy file nhạc hợp lệ để thêm.", "warning");
    return;
  }

  const existing = await getAllAudioTracks();
  const nextOrderBase = existing.length;

  const tracksToSave = await Promise.all(
    validFiles.map(async (file, index) => ({
      id: crypto.randomUUID(),
      name: file.name,
      type: file.type || "audio/*",
      data: await readFileAsDataUrl(file),
      artwork: await extractAudioArtwork(file),
      order: nextOrderBase + index
    }))
  );

  for (const track of tracksToSave) {
    await saveAudioTrack(track);
  }

  await loadAudioTracks();
  await restoreAudioPlaybackState();
  updateAudioUI();
  setMessage(`Đã thêm ${tracksToSave.length} bài hát vào playlist.`, "success");
}

async function clearAudioPlaylist() {
  elements.audioPlayer.pause();
  elements.audioPlayer.removeAttribute("src");
  elements.audioPlayer.load();

  await clearAllAudioTracks();
  state.audioTracks = [];
  state.currentTrackIndex = -1;
  state.isAudioPlaying = false;
  state.audioPosition = 0;
  state.audioDuration = 0;
  state.audioRestoreState = null;
  await chrome.storage.local.remove(AUDIO_STATE_KEY);
  updateAudioUI();
  setMessage("Đã xóa toàn bộ playlist nhạc.", "success");
}

async function selectTrack(index, autoplay = false) {
  const track = state.audioTracks[index];
  if (!track) {
    return;
  }

  state.currentTrackIndex = index;
  state.audioPosition = 0;
  state.audioDuration = 0;
  state.audioRestoreState = autoplay ? null : state.audioRestoreState;
  elements.audioPlayer.src = track.data;
  elements.audioPlayer.load();
  updateAudioUI();
  await persistAudioPlaybackState();

  if (autoplay) {
    await elements.audioPlayer.play().catch(() => {
      setMessage("File nhạc này không phát được trong Chromium. Hãy thử định dạng khác.", "error");
    });
  }
}

function updateAudioUI() {
  const hasTracks = state.audioTracks.length > 0;

  elements.audioCount.textContent = t(`${state.audioTracks.length} bài`);
  elements.audioCurrent.textContent = state.audioTracks[state.currentTrackIndex]?.name || t("Chưa có bài hát nào.");
  elements.audioPlay.textContent = t(state.isAudioPlaying ? "Tạm dừng" : "Phát");
  elements.audioPrev.disabled = !hasTracks;
  elements.audioNext.disabled = !hasTracks;
  elements.audioPlay.disabled = !hasTracks;
  elements.clearAudio.disabled = !hasTracks;
  elements.audioHelp.textContent = t(hasTracks
    ? "Playlist và lịch sử phát được lưu cục bộ sau khi reload popup."
    : "Thêm nhiều bài hát và phát các định dạng mà trình duyệt hỗ trợ.");

  updateAudioProgressUI();
  updateAudioVolumeUI();
  renderAudioList();
}

function updateAudioProgressUI() {
  const duration = Number.isFinite(elements.audioPlayer.duration) ? elements.audioPlayer.duration : state.audioDuration;
  const currentTime = Number.isFinite(elements.audioPlayer.currentTime) ? elements.audioPlayer.currentTime : state.audioPosition;
  const progress = duration > 0 ? Math.min((currentTime / duration) * 100, 100) : 0;

  elements.audioProgress.value = String(progress || 0);
  elements.audioCurrentTime.textContent = formatTime(currentTime);
  elements.audioDuration.textContent = formatTime(duration);
  elements.audioProgress.disabled = duration <= 0;
}

function updateAudioVolumeUI() {
  const volumePercent = Math.round(state.audioVolume * 100);
  elements.audioVolume.value = String(volumePercent);
  elements.audioVolumeValue.textContent = `${volumePercent}%`;
}

function applyAudioVolume() {
  elements.audioPlayer.volume = state.audioVolume;
}

function renderAudioList() {
  elements.audioList.innerHTML = "";

  if (state.audioTracks.length === 0) {
    elements.audioList.innerHTML = `<div class="empty-state">${t("Playlist đang trống.")}</div>`;
    return;
  }

  const fragment = document.createDocumentFragment();
  state.audioTracks.forEach((track, index) => {
    const button = document.createElement("button");
    button.type = "button";
    button.className = `track-btn${index === state.currentTrackIndex ? " active" : ""}`;
    button.textContent = track.name;
    button.addEventListener("click", async () => {
      await selectTrack(index, true);
    });
    fragment.appendChild(button);
  });

  elements.audioList.appendChild(fragment);
}

async function restoreAudioPlaybackState() {
  if (state.currentTrackIndex < 0) {
    updateAudioUI();
    return;
  }

  const track = state.audioTracks[state.currentTrackIndex];
  if (!track) {
    updateAudioUI();
    return;
  }

  elements.audioPlayer.src = track.data;
  elements.audioPlayer.load();
  applyAudioVolume();
  updateAudioUI();
}

function normalizeAudioPlaybackState(value) {
  if (!value || typeof value !== "object") {
    return null;
  }

  return {
    trackId: typeof value.trackId === "string" ? value.trackId : "",
    position: Number.isFinite(value.position) ? Math.max(0, value.position) : 0,
    volume: Number.isFinite(value.volume) ? Math.min(Math.max(value.volume, 0), 1) : 1,
    wasPlaying: Boolean(value.wasPlaying)
  };
}

async function persistAudioPlaybackState() {
  const track = state.audioTracks[state.currentTrackIndex];
  const payload = track
    ? {
        trackId: track.id,
        position: Number.isFinite(elements.audioPlayer.currentTime) ? elements.audioPlayer.currentTime : state.audioPosition,
        volume: state.audioVolume,
        wasPlaying: state.isAudioPlaying
      }
    : null;

  await chrome.storage.local.set({ [AUDIO_STATE_KEY]: payload });
}

function formatTime(value) {
  const totalSeconds = Math.max(0, Math.floor(Number(value) || 0));
  const minutes = Math.floor(totalSeconds / 60);
  const seconds = totalSeconds % 60;
  return `${String(minutes).padStart(2, "0")}:${String(seconds).padStart(2, "0")}`;
}

function openAudioDb() {
  return new Promise((resolve, reject) => {
    const request = indexedDB.open(AUDIO_DB_NAME, 1);

    request.onupgradeneeded = () => {
      const db = request.result;
      if (!db.objectStoreNames.contains(AUDIO_STORE_NAME)) {
        db.createObjectStore(AUDIO_STORE_NAME, { keyPath: "id" });
      }
    };

    request.onsuccess = () => resolve(request.result);
    request.onerror = () => reject(request.error || new Error("Không thể mở audio database."));
  });
}

async function getAllAudioTracks() {
  const db = await openAudioDb();

  return new Promise((resolve, reject) => {
    const transaction = db.transaction(AUDIO_STORE_NAME, "readonly");
    const store = transaction.objectStore(AUDIO_STORE_NAME);
    const request = store.getAll();

    request.onsuccess = () => {
      const tracks = Array.isArray(request.result) ? request.result : [];
      tracks.sort((a, b) => (a.order || 0) - (b.order || 0));
      resolve(tracks);
      db.close();
    };

    request.onerror = () => {
      reject(request.error || new Error("Không thể đọc playlist."));
      db.close();
    };
  });
}

async function saveAudioTrack(track) {
  const db = await openAudioDb();

  return new Promise((resolve, reject) => {
    const transaction = db.transaction(AUDIO_STORE_NAME, "readwrite");
    const store = transaction.objectStore(AUDIO_STORE_NAME);
    const request = store.put(track);

    request.onsuccess = () => {
      resolve();
      db.close();
    };

    request.onerror = () => {
      reject(request.error || new Error("Không thể lưu file nhạc."));
      db.close();
    };
  });
}

async function clearAllAudioTracks() {
  const db = await openAudioDb();

  return new Promise((resolve, reject) => {
    const transaction = db.transaction(AUDIO_STORE_NAME, "readwrite");
    const store = transaction.objectStore(AUDIO_STORE_NAME);
    const request = store.clear();

    request.onsuccess = () => {
      resolve();
      db.close();
    };

    request.onerror = () => {
      reject(request.error || new Error("Không thể xóa playlist."));
      db.close();
    };
  });
}

async function extractAudioArtwork(file) {
  const buffer = await file.arrayBuffer();
  const bytes = new Uint8Array(buffer);

  if (isId3v2(bytes)) {
    const artwork = extractId3Artwork(bytes);
    if (artwork) {
      return artwork;
    }
  }

  return "";
}

async function extractAudioArtworkFromDataUrl(dataUrl) {
  try {
    const bytes = dataUrlToBytes(dataUrl);
    if (!isId3v2(bytes)) {
      return "";
    }

    return extractId3Artwork(bytes);
  } catch (error) {
    return "";
  }
}

function isId3v2(bytes) {
  return bytes.length > 10 && bytes[0] === 0x49 && bytes[1] === 0x44 && bytes[2] === 0x33;
}

function extractId3Artwork(bytes) {
  const version = bytes[3];
  const tagSize = readSynchsafeInteger(bytes, 6);
  let offset = 10;
  const end = Math.min(bytes.length, 10 + tagSize);

  while (offset + 10 <= end) {
    const frameId = readAscii(bytes, offset, 4);
    if (!frameId.trim()) {
      break;
    }

    const frameSize = version === 4
      ? readSynchsafeInteger(bytes, offset + 4)
      : readUInt32(bytes, offset + 4);

    if (frameSize <= 0 || offset + 10 + frameSize > end) {
      break;
    }

    if (frameId === "APIC") {
      return parseApicFrame(bytes.slice(offset + 10, offset + 10 + frameSize));
    }

    offset += 10 + frameSize;
  }

  return "";
}

function parseApicFrame(frame) {
  if (!frame.length) {
    return "";
  }

  const encoding = frame[0];
  let cursor = 1;
  const mimeEnd = frame.indexOf(0x00, cursor);
  if (mimeEnd === -1) {
    return "";
  }

  const mime = readAscii(frame, cursor, mimeEnd - cursor) || "image/jpeg";
  cursor = mimeEnd + 1;
  cursor += 1;

  const descriptionEnd = findTextTerminator(frame, cursor, encoding);
  if (descriptionEnd === -1) {
    return "";
  }

  cursor = descriptionEnd + (encoding === 1 || encoding === 2 ? 2 : 1);
  const imageBytes = frame.slice(cursor);
  if (!imageBytes.length) {
    return "";
  }

  return `data:${mime};base64,${bytesToBase64(imageBytes)}`;
}

function findTextTerminator(bytes, start, encoding) {
  if (encoding === 1 || encoding === 2) {
    for (let i = start; i < bytes.length - 1; i += 1) {
      if (bytes[i] === 0x00 && bytes[i + 1] === 0x00) {
        return i;
      }
    }
    return bytes.length;
  }

  const end = bytes.indexOf(0x00, start);
  return end === -1 ? bytes.length : end;
}

function readAscii(bytes, start, length) {
  return String.fromCharCode(...bytes.slice(start, start + length));
}

function readSynchsafeInteger(bytes, start) {
  return (
    ((bytes[start] & 0x7f) << 21) |
    ((bytes[start + 1] & 0x7f) << 14) |
    ((bytes[start + 2] & 0x7f) << 7) |
    (bytes[start + 3] & 0x7f)
  );
}

function readUInt32(bytes, start) {
  return (
    (bytes[start] << 24) |
    (bytes[start + 1] << 16) |
    (bytes[start + 2] << 8) |
    bytes[start + 3]
  ) >>> 0;
}

function bytesToBase64(bytes) {
  let binary = "";
  const chunkSize = 0x8000;

  for (let i = 0; i < bytes.length; i += chunkSize) {
    binary += String.fromCharCode(...bytes.slice(i, i + chunkSize));
  }

  return btoa(binary);
}

function dataUrlToBytes(dataUrl) {
  const commaIndex = dataUrl.indexOf(",");
  if (commaIndex === -1) {
    throw new Error("Invalid data URL");
  }

  const base64 = dataUrl.slice(commaIndex + 1);
  const binary = atob(base64);
  const bytes = new Uint8Array(binary.length);

  for (let index = 0; index < binary.length; index += 1) {
    bytes[index] = binary.charCodeAt(index);
  }

  return bytes;
}

function renderPageState() {
  if (!state.activeTab?.url) {
    elements.pageStatusLabel.textContent = t("Không tìm thấy tab");
    elements.pageStatus.className = "status-pill error";
    return;
  }

  let url;
  try {
    url = new URL(state.activeTab.url);
  } catch (error) {
    elements.pageStatusLabel.textContent = t("Không tìm thấy tab");
    elements.pageStatus.className = "status-pill error";
    return;
  }
  const hostname = url.hostname.toLowerCase().replace(/^www\./, "");
  const pathname = url.pathname.replace(/\/$/, "");

  if (state.isOnStory) {
    elements.pageStatusLabel.textContent = t("Facebook · Story");
    elements.pageStatus.className = `status-pill ${state.isPageConnected ? "ready" : "warning"}`;
    return;
  }

  if (state.isOnMessages) {
    elements.pageStatusLabel.textContent = t("Facebook · Messages");
    elements.pageStatus.className = `status-pill ${state.antiUnsendEnabled ? "ready" : "warning"}`;
    return;
  }

  if (state.isOnFacebook) {
    elements.pageStatusLabel.textContent = pathname ? `${hostname}${pathname}` : t("Facebook · Trang chủ");
    elements.pageStatus.className = "status-pill warning";
    return;
  }

  elements.pageStatusLabel.textContent = pathname ? `${hostname}${pathname}` : hostname;
  elements.pageStatus.className = "status-pill error";
}

function updateControls() {
  const disabled = !state.isOnStory || !state.isPageConnected || state.isPopupBusy;
  elements.search.disabled = state.allEmojis.length === 0;
  elements.refreshStatus.disabled = state.isPopupBusy;
  elements.openStory.disabled = state.isPopupBusy;

  document.querySelectorAll(".emoji-btn, .recent-btn").forEach((button) => {
    button.disabled = disabled;
  });
}

function filterEmojis(query) {
  const normalized = query.trim();
  if (!normalized) {
    state.filteredEmojis = [...state.allEmojis];
    return;
  }

  state.filteredEmojis = state.allEmojis.filter((emoji) => {
    const rawValue = String(emoji?.value || "");
    const name = String(emoji?.name || "");
    return rawValue.includes(normalized) || name.toLowerCase().includes(normalized.toLowerCase());
  });
}

function renderEmojiGrid() {
  elements.grid.innerHTML = "";

  if (state.filteredEmojis.length === 0) {
    elements.grid.innerHTML = `<div class="empty-state">${t("Không có emoji phù hợp với từ khóa hiện tại.")}</div>`;
    return;
  }

  const fragment = document.createDocumentFragment();

  state.filteredEmojis.forEach((emoji) => {
    const button = document.createElement("button");
    button.type = "button";
    button.className = "emoji-btn";
    button.textContent = emoji.value;
    button.title = emoji.name || emoji.value;
    button.disabled = !state.isOnStory || !state.isPageConnected || state.isPopupBusy;
    button.addEventListener("click", () => triggerReaction(emoji.value));
    fragment.appendChild(button);
  });

  elements.grid.appendChild(fragment);
}

function renderRecentEmojis() {
  elements.recentList.innerHTML = "";

  if (state.recentEmojis.length === 0) {
    elements.recentList.innerHTML = `<div class="empty-state" style="grid-column: 1 / -1;">${t("Các emoji bạn dùng gần đây sẽ hiện ở đây.")}</div>`;
    return;
  }

  const fragment = document.createDocumentFragment();

  state.recentEmojis.forEach((value) => {
    const button = document.createElement("button");
    button.type = "button";
    button.className = "recent-btn";
    button.textContent = value;
    button.title = t(`Gửi lại ${value}`);
    button.disabled = !state.isOnStory || !state.isPageConnected || state.isPopupBusy;
    button.addEventListener("click", () => triggerReaction(value));
    fragment.appendChild(button);
  });

  elements.recentList.appendChild(fragment);
}

async function triggerReaction(emoji) {
  if (!state.isOnStory || !state.isPageConnected || !state.activeTab?.id) {
    setMessage("Mở một Facebook Story trước khi gửi reaction.", "warning");
    return;
  }

  state.isPopupBusy = true;
  updateControls();
  setMessage(`Đang gửi ${emoji}...`);

  const response = await sendCommand("TRIGGER_REACTION", emoji);

  state.isPopupBusy = false;
  updateControls();

  if (response?.status === "success") {
    saveRecentEmoji(emoji);
    setMessage(`Đã gửi reaction ${emoji} tới story hiện tại.`, "success");
    return;
  }

  const errorText = response?.message || "Tab hiện tại chưa sẵn sàng hoặc Facebook từ chối yêu cầu.";
  setMessage(errorText, "error");
}

function saveRecentEmoji(value) {
  state.recentEmojis = [value, ...state.recentEmojis.filter((item) => item !== value)].slice(0, RECENT_EMOJIS_LIMIT);
  chrome.storage.local.set({ recentEmojis: state.recentEmojis });
  renderRecentEmojis();
  updateControls();
}

function sendCommand(action, payload) {
  return new Promise((resolve) => {
    if (!state.activeTab?.id) {
      resolve({ status: "error", message: "Không tìm thấy tab đang hoạt động." });
      return;
    }

    chrome.tabs.sendMessage(state.activeTab.id, { action, payload }, (response) => {
      if (chrome.runtime.lastError) {
        resolve({
          status: "error",
          message: "Không thể kết nối với tab này. Hãy mở Facebook Story và tải lại trang."
        });
        return;
      }

      resolve(response || { status: "error", message: "Tab không trả về phản hồi hợp lệ." });
    });
  });
}

function setMessage(text, tone = "") {
  elements.message.textContent = t(text);
  elements.message.className = tone ? `message ${tone}` : "message";
}

function shortenUrl(url) {
  try {
    const { hostname, pathname } = new URL(url);
    return `${hostname}${pathname}`.slice(0, 36);
  } catch (error) {
    return url.slice(0, 36);
  }
}
