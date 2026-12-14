chrome.commands.onCommand.addListener(async (cmd) => {
  if (cmd !== 'toggle-widget') return;
  const [tab] = await chrome.tabs.query({ active: true, currentWindow: true });
  if (!tab) return;
  chrome.tabs.sendMessage(tab.id, { type: 'toggle' }).catch(() => {
    // Tab không phải youpass.vn hoặc chưa tải content script: bỏ qua
  });
});

const openStats = () => chrome.tabs.create({ url: chrome.runtime.getURL('stats.html') });
chrome.action.onClicked.addListener(openStats);
chrome.runtime.onMessage.addListener((msg) => { if (msg && msg.type === 'open-stats') openStats(); });
