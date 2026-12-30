const host = location.hostname.replace(/^www\./, "");
const style = document.createElement("style");

function apply(s) {
  const known = Object.keys(FAAH_SITES).find(d => host === d || host.endsWith("." + d));
  const aiKey = Object.keys(FAAH_AI).find(d => host === d || host.endsWith("." + d));
  const full = s.all || s.full.includes(host);
  const custom = s.custom.includes(host);
  const active = s.enabled && !s.off.includes(host) && (known || custom || full || (aiKey && s.ai));
  const sel = full ? FAAH_PAGE : known ? FAAH_SITES[known] : aiKey && s.ai ? FAAH_AI[aiKey] + ', [class*="message" i], .markdown' : FAAH_GENERIC;
  style.textContent = active ? `
    :is(${sel}) { filter: blur(${s.blur}px) !important; }
    :is(${sel}):hover, :is(${sel}):hover :is(${sel}) { filter: none !important; }` : "";
  const box = 'textarea, [role="textbox"], [contenteditable]:not([contenteditable="false"])';
  if (active && s.typing) style.textContent += `
    :is(${box}) { filter: blur(${s.blur}px) !important; }
    :is(${box}):hover { filter: none !important; }`;
  document.documentElement.dataset.faahNotify = active && s.notify ? "1" : "0";
  if (!style.isConnected) document.documentElement.appendChild(style);
}

const load = () => chrome.storage.local.get(
  { enabled: true, notify: true, typing: true, blur: 6, ai: false, all: false, full: [], off: [], custom: [] }, apply);
load();
chrome.storage.onChanged.addListener(load);
