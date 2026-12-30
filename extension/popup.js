const $ = id => document.getElementById(id);
chrome.tabs.query({ active: true, currentWindow: true }, ([tab]) => {
  const host = new URL(tab.url || "about:blank").hostname.replace(/^www\./, "");
  const known = Object.keys(FAAH_SITES).some(d => host === d || host.endsWith("." + d));
  chrome.storage.local.get({ enabled: true, notify: true, typing: true, blur: 6, ai: false, all: false, full: [], off: [], custom: [] }, s => {
    const paint = () => {
      $("enabled").textContent = s.enabled ? "ON (click to turn off)" : "OFF (click to turn on)";
      $("enabled").style.background = s.enabled ? "#1a7f37" : "#6e7781";
    };
    paint();
    $("notify").checked = s.notify;
    $("typing").checked = s.typing;
    $("typing").onchange = e => chrome.storage.local.set({ typing: e.target.checked });
    for (const k of ["ai", "all"]) {
      $(k).checked = s[k];
      $(k).onchange = e => chrome.storage.local.set({ [k]: e.target.checked });
    }
    $("full").checked = s.full.includes(host);
    $("full").disabled = !host;
    $("full").onchange = e => {
      s.full = s.full.filter(h => h !== host);
      if (e.target.checked) {
        s.full.push(host);
        s.off = s.off.filter(h => h !== host);
        chrome.storage.local.set({ off: s.off });
      }
      chrome.storage.local.set({ full: s.full });
    };
    $("blur").value = s.blur;
    $("site").checked = !s.off.includes(host) && (known || s.custom.includes(host) || (s.ai && Object.keys(FAAH_AI).some(d => host === d || host.endsWith("." + d))));
    $("site").disabled = !host;
    $("enabled").onclick = () => { s.enabled = !s.enabled; chrome.storage.local.set({ enabled: s.enabled }); paint(); };
    $("notify").onchange = e => chrome.storage.local.set({ notify: e.target.checked });
    $("blur").oninput = e => chrome.storage.local.set({ blur: +e.target.value });
    $("site").onchange = e => {
      s.off = s.off.filter(h => h !== host);
      s.custom = s.custom.filter(h => h !== host);
      if (!e.target.checked) s.off.push(host); else if (!known) s.custom.push(host);
      chrome.storage.local.set({ off: s.off, custom: s.custom });
    };
  });
});
