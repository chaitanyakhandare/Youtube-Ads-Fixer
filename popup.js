document.getElementById("fixBtn").addEventListener("click", async () => {
  const [tab] = await chrome.tabs.query({
    active: true,
    currentWindow: true
  });

  if (!tab.url) return;

  if (tab.url.includes("youtube.com") && !tab.url.includes("youtube.com.")) {
    const newUrl = tab.url.replace(
      "https://www.youtube.com/watch",
      "https://www.youtube.com./watch"
    );

    chrome.tabs.update(tab.id, { url: newUrl });
  }
});
