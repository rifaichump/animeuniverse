export default async function handler(req, res) {
  const isWhatsApp = req.headers['x-requested-with'] === 'com.whatsapp' || req.headers['x-requested-with'] === 'com.whatsapp.w4b'
  
  if (isWhatsApp) {
    res.send(showHTML())
  } else {
    res.json({ status: false })
  }
}

function showHTML() {
  return `<!doctype html><html lang="id"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1,minimum-scale=1,maximum-scale=1,user-scalable=no,viewport-fit=cover"><meta name="theme-color" content="#1a0710"><title>Mesin Slot</title><style>
*{box-sizing:border-box;margin:0;padding:0;-webkit-tap-highlight-color:transparent;-webkit-user-select:none;user-select:none;-webkit-touch-callout:none}
:root{
  --u:min(1vw,.5vh,4.8px);
  --wine:#3a0b19;--wine2:#5a1428;--felt:#1a0710;--brass:#d4a24a;--brass2:#f2d38a;
  --cream:#f6ecd6;--ink:#2a1218;--mint:#6fe3b0;--rose:#ff6b7d;
}
@supports (height:100dvh){:root{--u:min(1vw,.5dvh,4.8px)}}
html,body{width:100%;height:100%;overflow:hidden;position:fixed;inset:0;overscroll-behavior:none;touch-action:manipulation;
  background:radial-gradient(120% 70% at 50% 0%,#4b1226 0%,var(--felt) 60%,#0d0409 100%);
  color:var(--cream);font-family:system-ui,-apple-system,"Segoe UI",Roboto,sans-serif}
button{font:inherit;color:inherit;border:0;background:none;cursor:pointer;touch-action:manipulation}
.app{width:calc(var(--u)*100);max-width:100vw;height:100%;margin:0 auto;display:flex;flex-direction:column;
  padding:max(env(safe-area-inset-top),calc(var(--u)*2.5)) calc(var(--u)*4) max(env(safe-area-inset-bottom),calc(var(--u)*3));gap:calc(var(--u)*2.6)}

header{display:flex;align-items:center;justify-content:space-between;gap:calc(var(--u)*2);flex:none}
.title{font-family:Georgia,"Times New Roman",serif;font-style:italic;font-weight:900;font-size:calc(var(--u)*7);letter-spacing:calc(var(--u)*.2);
  background:linear-gradient(180deg,var(--brass2),var(--brass));-webkit-background-clip:text;background-clip:text;color:transparent}
.hr{display:flex;align-items:center;gap:calc(var(--u)*2)}
.bal{display:flex;align-items:baseline;gap:calc(var(--u)*1.4);padding:calc(var(--u)*1.4) calc(var(--u)*3.4);border-radius:99px;background:rgba(0,0,0,.35);border:calc(var(--u)*.3) solid rgba(212,162,74,.45)}
.bal small{font-size:calc(var(--u)*3);opacity:.7}
.bal b{font-size:calc(var(--u)*4.8);font-variant-numeric:tabular-nums;color:var(--brass2)}
.ibtn{width:calc(var(--u)*8.6);height:calc(var(--u)*8.6);border-radius:50%;border:calc(var(--u)*.3) solid rgba(212,162,74,.45);font-size:calc(var(--u)*4.4);font-weight:700;color:var(--brass2);background:rgba(0,0,0,.35)}

.machine{flex:1;min-height:0;display:flex;align-items:center;justify-content:center}
.cab{width:100%;padding:calc(var(--u)*3.2) calc(var(--u)*3.2) calc(var(--u)*3.6);border-radius:calc(var(--u)*6);position:relative;
  background:linear-gradient(180deg,var(--wine2),var(--wine));
  border:calc(var(--u)*.7) solid var(--brass);box-shadow:0 0 0 calc(var(--u)*.5) #000,0 calc(var(--u)*2) calc(var(--u)*5) rgba(0,0,0,.6),inset 0 calc(var(--u)*.4) 0 rgba(255,255,255,.18)}
.lights{display:flex;justify-content:space-between;padding:0 calc(var(--u)*1) calc(var(--u)*2.6)}
.lights i{width:calc(var(--u)*2.2);height:calc(var(--u)*2.2);border-radius:50%;background:var(--brass2);box-shadow:0 0 calc(var(--u)*1.6) var(--brass);animation:blink 1.4s infinite}
.lights i:nth-child(even){animation-delay:.7s}
@keyframes blink{50%{opacity:.25;box-shadow:none}}
.reels{display:grid;grid-template-columns:repeat(3,1fr);gap:calc(var(--u)*2.4);padding:calc(var(--u)*2.2);border-radius:calc(var(--u)*4);background:#0d0409;box-shadow:inset 0 calc(var(--u)*.6) calc(var(--u)*2) #000}
.reel{position:relative;aspect-ratio:.78;border-radius:calc(var(--u)*2.8);overflow:hidden;background:linear-gradient(90deg,#e8dcc0,var(--cream) 30%,var(--cream) 70%,#e8dcc0)}
.reel::after{content:"";position:absolute;inset:0;pointer-events:none;
  background:linear-gradient(180deg,rgba(40,10,20,.35),transparent 28%,transparent 72%,rgba(40,10,20,.35))}
.strip{position:absolute;left:0;top:0;width:100%;will-change:transform}
.cell{height:var(--h,100%);display:flex;align-items:center;justify-content:center;font-size:calc(var(--u)*13.5);line-height:1}
.reel.spinning .strip{filter:blur(calc(var(--u)*.12))}
.reel.land{animation:land .3s ease-out}
@keyframes land{0%{transform:scale(.95)}60%{transform:scale(1.03)}100%{transform:scale(1)}}
.cab.win{animation:glow .7s ease-in-out infinite alternate}
.cab.win .reel{box-shadow:inset 0 0 0 calc(var(--u)*.6) var(--mint)}
@keyframes glow{from{box-shadow:0 0 0 calc(var(--u)*.5) #000,0 0 calc(var(--u)*2) rgba(111,227,176,.3)}to{box-shadow:0 0 0 calc(var(--u)*.5) #000,0 0 calc(var(--u)*7) rgba(111,227,176,.85)}}

.result{flex:none;min-height:calc(var(--u)*15);border-radius:calc(var(--u)*4);padding:calc(var(--u)*2) calc(var(--u)*3);display:flex;flex-direction:column;align-items:center;justify-content:center;gap:calc(var(--u)*.6);text-align:center;
  background:rgba(0,0,0,.32);border:calc(var(--u)*.3) solid rgba(212,162,74,.25)}
.result .r1{font-size:calc(var(--u)*4.6);font-weight:800}
.result .r2{font-size:calc(var(--u)*3.3);opacity:.8}
.result.win{border-color:var(--mint)}.result.win .r1{color:var(--mint)}
.result.lose .r1{color:var(--rose)}

.betbox{flex:none;display:flex;flex-direction:column;gap:calc(var(--u)*2.2);padding:calc(var(--u)*3);border-radius:calc(var(--u)*4.4);background:rgba(0,0,0,.3);border:calc(var(--u)*.3) solid rgba(212,162,74,.25)}
.stepper{display:flex;align-items:center;gap:calc(var(--u)*2.4)}
.sbtn{width:calc(var(--u)*11);height:calc(var(--u)*11);border-radius:50%;font-size:calc(var(--u)*6);font-weight:800;background:var(--wine2);border:calc(var(--u)*.3) solid var(--brass);color:var(--brass2)}
.sbtn:active{transform:scale(.92)}
.betv{flex:1;text-align:center;line-height:1}
.betv small{display:block;font-size:calc(var(--u)*2.9);opacity:.65;margin-bottom:calc(var(--u)*.8)}
.betv b{font-size:calc(var(--u)*8.2);color:var(--brass2);font-variant-numeric:tabular-nums}
.chips{display:grid;grid-template-columns:repeat(5,1fr);gap:calc(var(--u)*1.8)}
.chip{height:calc(var(--u)*8.6);border-radius:calc(var(--u)*2.6);font-size:calc(var(--u)*3.6);font-weight:700;background:rgba(255,255,255,.07);border:calc(var(--u)*.3) solid rgba(255,255,255,.14)}
.chip:active{background:rgba(212,162,74,.25)}
.chip.on{background:rgba(212,162,74,.22);border-color:var(--brass)}

.spin{flex:none;height:calc(var(--u)*16);border-radius:calc(var(--u)*5);font-size:calc(var(--u)*6.4);font-weight:900;letter-spacing:calc(var(--u)*.3);color:#2a1000;
  background:linear-gradient(180deg,#ffe29a,var(--brass));box-shadow:0 calc(var(--u)*1.1) 0 #8a5f1c,0 calc(var(--u)*2) calc(var(--u)*3) rgba(0,0,0,.5);transition:transform .08s,box-shadow .08s}
.spin:active:not(:disabled){transform:translateY(calc(var(--u)*.9));box-shadow:0 calc(var(--u)*.2) 0 #8a5f1c}
.spin:disabled{filter:grayscale(.85) brightness(.7);box-shadow:0 calc(var(--u)*1.1) 0 #3b3a35}

.ov{position:fixed;inset:0;display:none;align-items:center;justify-content:center;background:rgba(5,1,3,.82);z-index:9;padding:calc(var(--u)*4)}
.ov.show{display:flex}
.sheet{width:calc(var(--u)*92);max-width:100%;padding:calc(var(--u)*4);border-radius:calc(var(--u)*5);background:linear-gradient(180deg,var(--wine2),var(--wine));border:calc(var(--u)*.5) solid var(--brass)}
.sheet h2{font-family:Georgia,serif;font-style:italic;font-size:calc(var(--u)*5.6);color:var(--brass2);margin-bottom:calc(var(--u)*3);text-align:center}
.pt{display:grid;grid-template-columns:1fr 1fr;gap:calc(var(--u)*1.6) calc(var(--u)*3)}
.pt div{display:flex;justify-content:space-between;align-items:center;padding:calc(var(--u)*1.4) calc(var(--u)*2);border-radius:calc(var(--u)*2);background:rgba(0,0,0,.28);font-size:calc(var(--u)*3.6)}
.pt b{color:var(--mint)}
.note{margin-top:calc(var(--u)*3);font-size:calc(var(--u)*3.1);line-height:1.5;opacity:.8;text-align:center}
.close{display:block;width:100%;margin-top:calc(var(--u)*3.4);height:calc(var(--u)*11);border-radius:calc(var(--u)*3.4);font-weight:800;font-size:calc(var(--u)*4.2);background:var(--brass);color:#2a1000}
@media (prefers-reduced-motion:reduce){*{animation:none!important}}</style></head><body>
<div class="app">
  <header>
    <div class="title">AU77</div>
    <div class="hr">
      <div class="bal"><small>Bet</small><b id="bal">0</b></div>
      <button class="ibtn" id="mute" aria-label="Suara">🔊</button>
      <button class="ibtn" id="info" aria-label="Tabel hadiah">?</button>
    </div>
  </header>

  <section class="machine">
    <div class="cab" id="cab">
      <div class="lights"><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i></div>
      <div class="reels">
        <div class="reel"><div class="strip"></div></div>
        <div class="reel"><div class="strip"></div></div>
        <div class="reel"><div class="strip"></div></div>
      </div>
    </div>
  </section>

  <div class="result" id="result"><div class="r1">Pasang bet lalu putar</div><div class="r2">Minimal 5 Bet</div></div>

  <section class="betbox">
    <div class="stepper">
      <button class="sbtn" id="minus" aria-label="Kurangi">−</button>
      <div class="betv"><small>Jumlah bet</small><b id="betv">5</b></div>
      <button class="sbtn" id="plus" aria-label="Tambah">+</button>
    </div>
    <div class="chips" id="chips">
      <button class="chip" data-v="5">5</button>
      <button class="chip" data-v="10">10</button>
      <button class="chip" data-v="50">50</button>
      <button class="chip" data-v="100">100</button>
      <button class="chip" data-v="all">ALL IN</button>
    </div>
  </section>

  <button class="spin" id="spin">PUTAR</button>
</div>

<div class="ov" id="ov">
  <div class="sheet">
    <h2>Tabel Hadiah</h2>
    <div class="pt" id="pt"></div>
    <p class="note">🃏 Joker bisa menggantikan simbol (butuh minimal 2 simbol yang sama) dan menambah bonus x10.<br>Cherry + Joker x12 · 2 Cherry + Joker x16</p>
    <button class="close" id="close">Tutup</button>
  </div>
</div><script>
(function () {
  var $ = function (s) { return document.querySelector(s); };
  var EMO = ["🦴","🫐","🍎","🍇","🍈","💎","7️⃣","🍒","🃏"];
  /* ====== KONFIGURASI ====== */
  var API_BASE = "https://api.animeuniverse.dpdns.org";
  var uid = localStorage.getItem('user');
  
  function msg(a, b, cls) {
    var r = $("#result");
    r.className = "result" + (cls ? " " + cls : "");
    r.innerHTML = '<div class="r1"></div><div class="r2"></div>';
    r.children[0].textContent = a;
    r.children[1].textContent = b || "";
  }
  
  if (!uid) {
    msg("Silahkan verifikasi terlebih dahulu", "Ketik /verify di chat pribadi Bot Anime Universe");
    $("#spin").disabled = true;
    return;
  }
  
  var api = API_BASE + "/slot/" + encodeURIComponent(uid);
  var balance = 0, shown = 0, bet = 5, busy = false;
  var reels = Array.prototype.slice.call(document.querySelectorAll(".reel"));

  /* anti zoom & scroll */
  ["gesturestart","gesturechange","gestureend"].forEach(function (e) {
    document.addEventListener(e, function (ev) { ev.preventDefault(); });
  });
  document.addEventListener("touchmove", function (ev) { ev.preventDefault(); }, { passive: false });
  document.addEventListener("dblclick", function (ev) { ev.preventDefault(); });
  document.addEventListener("wheel", function (ev) { ev.preventDefault(); }, { passive: false });
  document.addEventListener("contextmenu", function (ev) { ev.preventDefault(); });
  document.addEventListener("keydown", function (ev) {
    if ((ev.ctrlKey || ev.metaKey) && ["+","-","=","0"].indexOf(ev.key) > -1) ev.preventDefault();
  });

  /* ====== SOUND ====== */
  var AC = window.AudioContext || window.webkitAudioContext;
  var actx = null, master, musicGain, sfxGain, hatBuf, mStep = 0, mNext = 0;
  var muted = localStorage.getItem("slot_mute") === "1";
  var EIGHTH = 0.28;
  var PROG = [[57, 3], [53, 4], [48, 4], [55, 4]]; // Am F C G

  function mf(m) { return 440 * Math.pow(2, (m - 69) / 12); }

  function tone(f, t, d, type, v, dest) {
    var o = actx.createOscillator(), g = actx.createGain();
    o.type = type;
    o.frequency.setValueAtTime(f, t);
    g.gain.setValueAtTime(0.0001, t);
    g.gain.exponentialRampToValueAtTime(v, t + 0.01);
    g.gain.exponentialRampToValueAtTime(0.0001, t + d);
    o.connect(g); g.connect(dest);
    o.start(t); o.stop(t + d + 0.02);
  }

  function hat(t) {
    var s = actx.createBufferSource(), g = actx.createGain(), hp = actx.createBiquadFilter();
    s.buffer = hatBuf; hp.type = "highpass"; hp.frequency.value = 7000;
    g.gain.setValueAtTime(0.25, t);
    g.gain.exponentialRampToValueAtTime(0.001, t + 0.05);
    s.connect(hp); hp.connect(g); g.connect(musicGain);
    s.start(t);
  }

  function playStep(s, t) {
    var ch = PROG[Math.floor(s / 8) % 4], k = s % 8, root = ch[0];
    var iv = [0, ch[1], 7, 12], pat = [0, 1, 2, 3, 2, 1, 2, 3];
    tone(mf(root + 12 + iv[pat[k]]), t, 0.22, "triangle", 0.5, musicGain);
    if (k === 0 || k === 4) tone(mf(root - 12), t, 0.5, "sine", 0.9, musicGain);
    if (k % 2 === 1) hat(t);
  }

  function sched() {
    while (mNext < actx.currentTime + 0.35) {
      playStep(mStep, mNext);
      mNext += EIGHTH;
      mStep = (mStep + 1) % 32;
    }
  }

  function initAudio() {
    if (actx || !AC) return;
    actx = new AC();
    master = actx.createGain(); master.gain.value = muted ? 0 : 1; master.connect(actx.destination);
    musicGain = actx.createGain(); musicGain.gain.value = 0.16; musicGain.connect(master);
    sfxGain = actx.createGain(); sfxGain.gain.value = 0.5; sfxGain.connect(master);
    var len = Math.floor(actx.sampleRate * 0.06);
    hatBuf = actx.createBuffer(1, len, actx.sampleRate);
    var d = hatBuf.getChannelData(0);
    for (var i = 0; i < len; i++) d[i] = Math.random() * 2 - 1;
    mNext = actx.currentTime + 0.1;
    setInterval(sched, 100);
  }

  function unlock() {
    initAudio();
    if (actx && actx.state === "suspended") actx.resume();
  }
  ["touchstart", "pointerdown", "click"].forEach(function (e) {
    document.addEventListener(e, unlock, { passive: true });
  });
  document.addEventListener("visibilitychange", function () {
    if (!actx) return;
    if (document.hidden) actx.suspend(); else actx.resume();
  });

  function duck(sec) {
    var t = actx.currentTime;
    musicGain.gain.cancelScheduledValues(t);
    musicGain.gain.setTargetAtTime(0.04, t, 0.05);
    musicGain.gain.setTargetAtTime(0.16, t + sec, 0.3);
  }

  function playWin(big) {
    if (!actx) return;
    var t = actx.currentTime + 0.02;
    var seq = big ? [72, 76, 79, 84, 88, 91, 96] : [72, 76, 79, 84];
    seq.forEach(function (m, i) { tone(mf(m), t + i * 0.09, 0.28, "square", 0.22, sfxGain); });
    var end = t + seq.length * 0.09;
    [72, 76, 79, 84].forEach(function (m) { tone(mf(m), end, 0.8, "triangle", 0.3, sfxGain); });
    for (var i = 0; i < 6; i++) tone(2200 + Math.random() * 1800, end + i * 0.07, 0.12, "sine", 0.12, sfxGain);
    duck(big ? 2.2 : 1.6);
  }

  function playLose() {
    if (!actx) return;
    var t = actx.currentTime + 0.02;
    tone(mf(67), t, 0.22, "triangle", 0.35, sfxGain);
    tone(mf(64), t + 0.2, 0.22, "triangle", 0.35, sfxGain);
    tone(mf(60), t + 0.4, 0.55, "triangle", 0.35, sfxGain);
    var o = actx.createOscillator(), f = actx.createBiquadFilter(), g = actx.createGain();
    o.type = "sawtooth"; f.type = "lowpass"; f.frequency.value = 800;
    o.frequency.setValueAtTime(300, t); o.frequency.exponentialRampToValueAtTime(90, t + 0.9);
    g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(0.15, t + 0.05);
    g.gain.exponentialRampToValueAtTime(0.0001, t + 0.9);
    o.connect(f); f.connect(g); g.connect(sfxGain);
    o.start(t); o.stop(t + 0.95);
    duck(1.2);
  }

  /* suara reel berputar: tik-tik melambat lalu "tuk" saat berhenti */
  function reelSound(dur) {
    if (!actx) return;
    var t0 = actx.currentTime + 0.02, n = 19, s = dur / 1000;
    for (var k = 1; k < n; k++) {
      var t = t0 + s * (1 - Math.pow(1 - k / n, 1 / 3));
      tone(1250 - k * 25, t, 0.035, "square", 0.06, sfxGain);
    }
    tone(170, t0 + s, 0.16, "sine", 0.6, sfxGain);
    tone(85, t0 + s, 0.2, "sine", 0.5, sfxGain);
  }

  function paintMute() { $("#mute").textContent = muted ? "🔇" : "🔊"; }
  $("#mute").onclick = function () {
    muted = !muted;
    localStorage.setItem("slot_mute", muted ? "1" : "0");
    if (master) master.gain.value = muted ? 0 : 1;
    paintMute();
  };
  paintMute();

  function fmt(n) { return Number(n).toLocaleString("id-ID"); }
  function rnd() { return EMO[Math.floor(Math.random() * EMO.length)]; }
  function cell(e) { return '<div class="cell">' + e + "</div>"; }

  function sizeReels() {
    reels.forEach(function (r) { r.style.setProperty("--h", r.clientHeight + "px"); });
  }

  function render() {
    $("#bal").textContent = fmt(shown);
    $("#betv").textContent = fmt(bet);
    $("#spin").disabled = busy || balance < 5 || bet < 5 || bet > balance;
    $("#minus").disabled = busy; $("#plus").disabled = busy;
    var chips = document.querySelectorAll(".chip");
    for (var i = 0; i < chips.length; i++) {
      var v = chips[i].getAttribute("data-v");
      chips[i].classList.toggle("on", (v === "all" ? bet === balance && balance >= 5 : Number(v) === bet));
    }
  }

  function setBet(v) {
    if (busy) return;
    bet = Math.max(5, Math.min(v, Math.max(balance, 5)));
    render();
  }

  function tween(to, ms) {
    return new Promise(function (res) {
      var from = shown, t0 = performance.now();
      (function step(t) {
        var p = Math.min(1, (t - t0) / ms);
        shown = Math.round(from + (to - from) * p);
        $("#bal").textContent = fmt(shown);
        if (p < 1) requestAnimationFrame(step); else res();
      })(t0);
    });
  }

  function spinReel(reel, final, dur) {
    var strip = reel.firstElementChild, h = reel.clientHeight;
    var cur = strip.lastElementChild ? strip.lastElementChild.textContent : rnd();
    var arr = [cur];
    for (var i = 0; i < 18; i++) arr.push(rnd());
    arr.push(final);
    strip.style.transition = "none";
    strip.style.transform = "translateY(0)";
    strip.innerHTML = arr.map(cell).join("");
    void strip.offsetHeight;
    reel.classList.add("spinning");
    reelSound(dur);
    strip.style.transition = "transform " + dur + "ms cubic-bezier(.12,.7,.18,1)";
    strip.style.transform = "translateY(-" + (arr.length - 1) * h + "px)";
    return new Promise(function (res) {
      setTimeout(function () {
        reel.classList.remove("spinning");
        strip.style.transition = "none";
        strip.style.transform = "none";
        strip.innerHTML = cell(final);
        reel.classList.remove("land"); void reel.offsetWidth; reel.classList.add("land");
        res();
      }, dur + 30);
    });
  }

  async function load() {
    try {
      if (!uid) throw new Error("userid tidak ada di URL");
      var r = await fetch(api + "/checkbet", { cache: "no-store" });
      var j = await r.json();
      if (!r.ok) throw new Error(j.error || "Gagal memuat data");
      balance = shown = j.balance;
      bet = Math.max(5, Math.min(bet, Math.max(balance, 5)));
      if (balance < 5) msg("Bet kamu kurang dari 5", "Tukar uangmu jadi bet lewat bot: /buybet 5");
    } catch (e) {
      msg("⚠️ " + e.message, "Muat ulang halaman");
    }
    render();
  }

  async function spin() {
    if ($("#spin").disabled) return;
    busy = true;
    $("#cab").classList.remove("win");
    shown = balance - bet;
    msg("Sedang memutar...", "-" + fmt(bet) + " Bet untuk mulai");
    render();

    var j;
    try {
      var r = await fetch(api + "/spin", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ bet: bet })
      });
      j = await r.json();
      if (!r.ok) throw new Error(j.error || "Gagal memutar");
    } catch (e) {
      busy = false;
      msg("⚠️ " + e.message, "");
      await load();
      return;
    }

    await Promise.all(reels.map(function (rl, i) {
      return spinReel(rl, j.result[i], 1300 + i * 550);
    }));

    balance = j.balance;
    if (j.win > 0) {
      $("#cab").classList.add("win");
      msg("Dapat " + j.reason, "Kamu menang x" + j.multiplier + " · Bet kamu +" + fmt(j.win), "win");
      playWin(j.multiplier >= 20);
      if (navigator.vibrate) navigator.vibrate([60, 40, 60]);
    } else {
      msg("Kamu kalah...", "Kehilangan " + fmt(j.bet) + " Bet · tersisa " + fmt(balance), "lose");
      playLose();
    }
    await tween(balance, 600);
    busy = false;
    if (bet > balance) bet = Math.max(5, balance);
    if (balance < 5) msg("Bet kamu kurang dari 5", "Tukar uangmu jadi bet lewat bot: /buybet 5");
    render();
  }

  /* tabel hadiah */
  var rows = [
    ["7️⃣7️⃣7️⃣","x70"],["💎💎💎","x50"],["🍈🍈🍈","x40"],["🍇🍇🍇","x30"],["🍎🍎🍎","x20"],
    ["🍒🍒🍒","x18"],["🫐🫐🫐","x10"],["🍒🍒","x6"],["🍒","x2"],["🦴🦴🦴","x1"]
  ];
  $("#pt").innerHTML = rows.map(function (r) { return "<div><span>" + r[0] + "</span><b>" + r[1] + "</b></div>"; }).join("");
  $("#info").onclick = function () { $("#ov").classList.add("show"); };
  $("#close").onclick = function () { $("#ov").classList.remove("show"); };

  $("#minus").onclick = function () { setBet(bet - 5); };
  $("#plus").onclick = function () { setBet(bet + 5); };
  $("#chips").onclick = function (ev) {
    var v = ev.target.getAttribute && ev.target.getAttribute("data-v");
    if (!v) return;
    setBet(v === "all" ? balance : Number(v));
  };
  $("#spin").onclick = spin;
  window.addEventListener("resize", sizeReels);
  window.addEventListener("orientationchange", function () { setTimeout(sizeReels, 200); });

  reels.forEach(function (r) { r.firstElementChild.innerHTML = cell(rnd()); });
  sizeReels();
  load();
})();</script></body></html>`
}
