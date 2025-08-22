let siteTimes = {};
let activeTab = null;
let lastTime = Date.now();

chrome.tabs.onActivated.addListener(activeInfo => {
  updateTime();
  activeTab = activeInfo.tabId;
  lastTime = Date.now();
});

chrome.tabs.onUpdated.addListener((tabId, changeInfo, tab) => {
  if (tab.active && changeInfo.status === "complete") {
    updateTime();
    activeTab = tabId;
    lastTime = Date.now();
  }
});

function updateTime() {
  if (activeTab !== null) {
    chrome.tabs.get(activeTab, tab => {
      if (chrome.runtime.lastError || !tab.url) return;
      let hostname = new URL(tab.url).hostname;
      let diff = Date.now() - lastTime;
      siteTimes[hostname] = (siteTimes[hostname] || 0) + diff;

      chrome.storage.local.set({ siteTimes });
    });
  }
}
