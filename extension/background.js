chrome.commands.onCommand.addListener(async cmd => {
  if (cmd !== "toggle") return;
  const { enabled } = await chrome.storage.local.get({ enabled: true });
  chrome.storage.local.set({ enabled: !enabled });
});

const badge = async () => {
  const { enabled } = await chrome.storage.local.get({ enabled: true });
  chrome.action.setBadgeText({ text: enabled ? "ON" : "OFF" });
  chrome.action.setBadgeBackgroundColor({ color: enabled ? "#1a7f37" : "#6e7781" });
};
chrome.storage.onChanged.addListener(badge);
chrome.runtime.onStartup.addListener(badge);
chrome.runtime.onInstalled.addListener(badge);
badge();
