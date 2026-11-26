// Toolbar button: on LinkedIn Jobs it shows or hides the Job Reader panel; anywhere else it opens LinkedIn Jobs.
chrome.action.onClicked.addListener(async (tab) => {
  const onJobs = tab && tab.url && /^https:\/\/www\.linkedin\.com\/jobs(\/|$|\?)/.test(tab.url);
  if (onJobs) {
    try { await chrome.tabs.sendMessage(tab.id, { type: 'jobscan-toggle' }); return; } catch { /* page opened before install: reload it */ }
    chrome.tabs.reload(tab.id);
    return;
  }
  chrome.tabs.create({ url: 'https://www.linkedin.com/jobs/' });
});
