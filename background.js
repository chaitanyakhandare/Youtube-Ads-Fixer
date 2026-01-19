// const fixedVideoIds = new Set();

// chrome.tabs.onUpdated.addListener((tabId, changeInfo, tab) => {
//   if (!tab.url) return;

//   // Only YouTube watch pages
//   if (!tab.url.startsWith("https://www.youtube.com/watch")) return;

//   const url = new URL(tab.url);
//   const videoId = url.searchParams.get("v");

//   if (!videoId) return;

//   // Fix each video only once
//   if (fixedVideoIds.has(videoId)) return;

//   fixedVideoIds.add(videoId);

//   const newUrl = tab.url.replace(
//     "https://www.youtube.com",
//     "https://www.youtube.com."
//   );

//   chrome.tabs.update(tabId, { url: newUrl });
// });


const fixedVideoIds = new Set();
const pendingFixTimers = new Map();

chrome.tabs.onUpdated.addListener((tabId, changeInfo, tab) => {
  if (!tab.url) return;

  if (!tab.url.startsWith("https://www.youtube.com/watch")) return;

  const url = new URL(tab.url);
  const videoId = url.searchParams.get("v");

  if (!videoId) return;

  // Already fixed this video → do nothing
  if (fixedVideoIds.has(videoId)) return;

  // Clear any existing pending fix for this tab
  if (pendingFixTimers.has(tabId)) {
    clearTimeout(pendingFixTimers.get(tabId));
  }

  // Delay the fix slightly to let YouTube settle
  const timer = setTimeout(() => {
    fixedVideoIds.add(videoId);

    const newUrl = tab.url.replace(
      "https://www.youtube.com/watch",
      "https://www.youtube.com./watch"
    );

    chrome.tabs.update(tabId, { url: newUrl });
    pendingFixTimers.delete(tabId);
  }, 300);

  pendingFixTimers.set(tabId, timer);
});
