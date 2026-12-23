export default async function handler(req, res) {
  const isWhatsApp = req.headers['x-requested-with'] === 'com.whatsapp' || req.headers['x-requested-with'] === 'com.whatsapp.w4b'
  
  if (isWhatsApp) {
    res.setHeader('Content-Type', 'text/html; charset=utf-8')
    res.send(showHTML())
  } else {
    res.json({ status: false })
  }
}

function showHTML() {
  return `<!DOCTYPE html>
<html lang="id">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width,initial-scale=1,maximum-scale=1,user-scalable=no,viewport-fit=cover">
<meta name="theme-color" content="#2b1a6b">
<title>Anime Universe</title>
<style>
:root{--bg:#2b1a6b;--paper:#fff;--ink:#17103a;--pink:#ff4f8b;--yellow:#ffd23f}
*{box-sizing:border-box;margin:0;padding:0;-webkit-tap-highlight-color:transparent}
html,body{position:fixed;inset:0;width:100%;overflow:hidden;overscroll-behavior:none;touch-action:none;background:var(--bg);font-family:system-ui,-apple-system,Roboto,sans-serif;color:var(--ink)}
main{height:var(--vh,100dvh);max-width:480px;margin:auto;display:flex;flex-direction:column;gap:clamp(8px,2vh,16px);
padding:max(14px,env(safe-area-inset-top)) 16px max(14px,env(safe-area-inset-bottom))}
header{color:#fff;text-align:center}
h1{font-size:clamp(24px,min(9vw,6vh),40px);font-weight:900;color:var(--yellow);text-shadow:3px 3px 0 var(--pink)}
header p{margin-top:6px;font-size:clamp(12px,2vh,15px);line-height:1.45}
form{flex:1;min-height:0;display:flex;flex-direction:column;gap:8px;background:var(--paper);border:3px solid var(--ink);border-radius:18px;box-shadow:5px 5px 0 var(--pink);padding:clamp(10px,2vh,18px)}
label{font-weight:700;font-size:14px}
input,textarea{width:100%;font:16px system-ui,sans-serif;color:var(--ink);background:#f4f2ff;border:2px solid var(--ink);border-radius:10px;padding:10px;outline:0}
input:focus,textarea:focus{border-color:var(--pink)}
textarea{flex:1;min-height:40px;resize:none;touch-action:pan-y;overscroll-behavior:contain}
.info{display:flex;justify-content:space-between;gap:8px;font-size:13px;min-height:18px}
#status{font-weight:700}
button{font:800 16px system-ui,sans-serif;background:var(--yellow);color:var(--ink);border:3px solid var(--ink);border-radius:12px;padding:clamp(9px,1.6vh,13px)}
button:active{transform:translateY(2px)}
button:disabled{opacity:.55}
@media (max-height:420px){header p,label{display:none}main{gap:6px}}
#done{position:fixed;inset:0;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:12px;padding:24px;text-align:center;background:var(--bg);color:#fff}
#done[hidden]{display:none}
#done svg{width:min(130px,30vh);height:auto;animation:pop .5s cubic-bezier(.2,1.6,.4,1) both}
#done circle{fill:#22c55e}
#done path{fill:none;stroke:#fff;stroke-width:9;stroke-linecap:round;stroke-linejoin:round;stroke-dasharray:80;stroke-dashoffset:80;animation:draw .4s .4s ease-out forwards}
#done h2{color:var(--yellow);font-size:28px}
@keyframes pop{from{transform:scale(0)}}
@keyframes draw{to{stroke-dashoffset:0}}
@media (prefers-reduced-motion:reduce){#done svg{animation:none}#done path{animation:none;stroke-dashoffset:0}}
</style>
</head>
<body>
<main>
<header>
<h1>Anime Universe</h1>
<p>Punya ide, saran, atau keluhan? Tulis di sini. Masukanmu membantu grup Anime Universe makin keren.</p>
</header>
<form id="form">
<label for="name">Nama</label>
<input id="name" maxlength="50" placeholder="Nama kamu" autocomplete="name" required>
<label for="text">Masukan</label>
<textarea id="text" maxlength="1000" placeholder="Tulis masukanmu..." required></textarea>
<div class="info"><span id="status" role="status"></span><span id="count">0/1000</span></div>
<button id="btn">Kirim masukan</button>
</form>
</main>
<div id="done" role="status" hidden>
<svg viewBox="0 0 100 100" aria-hidden="true"><circle cx="50" cy="50" r="48"/><path d="M28 52l15 15 30-32"/></svg>
<h2>Terima kasih!</h2>
<p>Masukan kamu sudah kami terima.</p>
</div>
<script>
const API_URL = "https://api.animeuniverse.dpdns.org/member/feedback";

const $ = id => document.getElementById(id);
const form = $("form"), nameEl = $("name"), textEl = $("text"), btn = $("btn"), statusEl = $("status");
const count = () => $("count").textContent = textEl.value.length + "/1000";
textEl.addEventListener("input", count);

const KEY = "au_masukan_1";
const showDone = () => {
  document.activeElement.blur();
  form.inert = true;
  $("done").hidden = false;
};
try { if (localStorage.getItem(KEY)) showDone(); } catch {}

form.addEventListener("submit", async e => {
  e.preventDefault();
  const name = nameEl.value.trim(), text = textEl.value.trim();
  if (!name || !text) return statusEl.textContent = "Isi nama dan masukan dulu.";
  btn.disabled = true;
  btn.textContent = "Mengirim...";
  statusEl.textContent = "";
  const ctrl = new AbortController(), timer = setTimeout(() => ctrl.abort(), 15000);
  try {
    const res = await fetch(API_URL, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ name, text }),
      signal: ctrl.signal
    });
    if (!res.ok) throw new Error(res.status);
    const data = await res.json();
    if (data.status !== true) throw new Error("status false");
    try { localStorage.setItem(KEY, "1"); } catch {}
    showDone();
  } catch {
    statusEl.textContent = "Gagal terkirim. Coba lagi.";
  } finally {
    clearTimeout(timer);
    btn.disabled = false;
    btn.textContent = "Kirim masukan";
  }
});

["gesturestart", "gesturechange", "dblclick"].forEach(t =>
  document.addEventListener(t, e => e.preventDefault(), { passive: false }));
document.addEventListener("touchmove", e => {
  if (e.touches.length > 1 || e.target !== textEl || textEl.scrollHeight <= textEl.clientHeight)
    e.preventDefault();
}, { passive: false });
document.addEventListener("wheel", e => { if (e.ctrlKey) e.preventDefault(); }, { passive: false });

const vv = window.visualViewport;
if (vv) {
  const fit = () => {
    document.documentElement.style.setProperty("--vh", vv.height + "px");
    window.scrollTo(0, 0);
  };
  vv.addEventListener("resize", fit);
  fit();
}
</script>
</body>
</html>`
}
