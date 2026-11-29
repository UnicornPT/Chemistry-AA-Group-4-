import {
  HALIDE_SOLUTIONS,
  HALOGENS,
  MYSTERY_QUESTIONS,
  RTP_CELSIUS,
} from '../chemistry/halogens';

export function buildStandaloneHtmlString(): string {
  const embeddedData = JSON.stringify({
    halogens: HALOGENS,
    halides: HALIDE_SOLUTIONS,
    questions: MYSTERY_QUESTIONS,
    rtp: RTP_CELSIUS,
  });

  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>Group VII Halogens Lab — IGCSE 0620 Chemistry</title>
  <style>
    :root {
      --bg: #f8fafc;
      --surface: #ffffff;
      --border: #e2e8f0;
      --text: #0f172a;
      --muted: #475569;
      --accent: #0284c7;
      --accent-soft: #e0f2fe;
    }
    * { box-sizing: border-box; }
    body {
      margin: 0;
      font-family: system-ui, -apple-system, Segoe UI, Roboto, sans-serif;
      background: var(--bg);
      color: var(--text);
      line-height: 1.5;
    }
    header {
      background: var(--surface);
      border-bottom: 1px solid var(--border);
      padding: 14px 24px;
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 24px;
      flex-wrap: wrap;
    }
    .brand { font-weight: 700; font-size: 18px; }
    nav { display: flex; gap: 20px; font-size: 14px; }
    nav a { color: var(--muted); text-decoration: none; font-weight: 500; }
    nav a:hover { color: var(--text); }
    main { max-width: 1120px; margin: 0 auto; padding: 28px 20px 56px; display: grid; gap: 24px; }
    .card {
      background: var(--surface);
      border: 1px solid var(--border);
      border-radius: 16px;
      padding: 24px;
    }
    .grid-2 { display: grid; grid-template-columns: repeat(auto-fit, minmax(300px, 1fr)); gap: 20px; }
    .btn-row { display: flex; flex-wrap: wrap; gap: 8px; }
    button {
      font: inherit;
      cursor: pointer;
      border-radius: 8px;
      border: 1px solid var(--border);
      background: var(--surface);
      color: var(--text);
      padding: 9px 14px;
      font-size: 14px;
      font-weight: 600;
    }
    button.active { background: var(--accent-soft); border-color: var(--accent); color: #0c4a6e; }
    button.primary { background: var(--accent); border-color: var(--accent); color: #ffffff; }
    button:disabled { opacity: 0.7; cursor: default; }
    .mono { font-family: ui-monospace, SFMono-Regular, Menlo, monospace; font-variant-numeric: tabular-nums; }
    .box { background: #f8fafc; border: 1px solid var(--border); border-radius: 12px; padding: 16px; }
    input[type="range"] { width: 100%; accent-color: var(--accent); }
    canvas { width: 100%; max-width: 280px; height: 200px; background: #f8fafc; border: 1px solid var(--border); border-radius: 10px; display: block; margin: 0 auto; }
    table { width: 100%; border-collapse: collapse; font-size: 14px; }
    th, td { text-align: left; padding: 10px 8px; border-bottom: 1px solid var(--border); }
    .feedback { margin-top: 12px; padding: 14px; border-radius: 10px; border: 1px solid var(--border); background: #f8fafc; }
    .feedback.ok { background: #ecfdf5; border-color: #6ee7b7; }
    .feedback.bad { background: #fffbeb; border-color: #fcd34d; }
    .segmented { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 4px; background: #f1f5f9; padding: 4px; border-radius: 10px; }
    .segmented button { border: none; background: transparent; padding: 8px 10px; font-size: 13px; border-radius: 7px; color: var(--muted); }
    .segmented button.active { background: #ffffff; color: var(--text); box-shadow: 0 1px 2px rgba(15, 23, 42, 0.08); }
    .matrix-table { width: 100%; border-collapse: separate; border-spacing: 6px; font-size: 12px; }
    .matrix-table th { border-bottom: none; padding: 4px 6px; color: var(--muted); font-weight: 600; }
    .matrix-table td { border-bottom: none; padding: 0; }
    .matrix-cell { width: 100%; padding: 8px 6px; font-size: 12px; font-weight: 500; border-radius: 8px; border: 1px solid var(--border); background: #f1f5f9; color: #64748b; text-align: center; }
    .matrix-cell.selected { border-color: var(--accent); background: #f0f9ff; color: #0c4a6e; font-weight: 600; }
    .matrix-cell.reacts { border-color: #a7f3d0; background: #ecfdf5; color: #065f46; }
    .matrix-cell.no-rxn { border-color: var(--border); background: #ffffff; color: #334155; }
    .starch-card { display: flex; align-items: center; justify-content: space-between; gap: 14px; background: #f8fafc; border: 1px solid var(--border); border-radius: 12px; padding: 12px 14px; cursor: pointer; }
  </style>
</head>
<body>
  <header>
    <div class="brand">Group VII Halogens Lab</div>
    <nav>
      <a href="#explorer">Elements</a>
      <a href="#reactivity">Reactivity</a>
      <a href="#displacement">Displacement</a>
      <a href="#trends">Trends</a>
      <a href="#quiz">Mystery Quiz</a>
    </nav>
  </header>

  <main>
    <section id="explorer" class="card">
      <p style="margin:0;font-size:12px;color:var(--accent);font-weight:600;">IGCSE 0620 Chemistry · Group VII Halogens</p>
      <h1 style="margin:4px 0 8px;font-size:26px;">Halogen States &amp; Diatomic Molecules at r.t.p.</h1>
      <p style="margin:0 0 18px;color:var(--muted);font-size:14px;">Click a halogen and adjust temperature to test chlorine, bromine, and iodine.</p>

      <div class="btn-row" id="halogen-buttons" style="margin-bottom:18px;"></div>

      <div class="grid-2">
        <div class="box" style="text-align:center;">
          <div style="display:flex;justify-content:space-between;font-size:13px;margin-bottom:8px;">
            <strong id="sample-title">Chlorine (Cl₂)</strong>
            <span class="mono" id="temp-badge">20 °C</span>
          </div>
          <svg id="flask-svg" viewBox="0 0 220 200" width="210" height="190" aria-label="Halogen flask"></svg>
          <p id="sample-label" style="margin:8px 0 0;font-weight:600;font-size:14px;"></p>
        </div>

        <div class="box">
          <div style="display:flex;justify-content:space-between;font-size:13px;margin-bottom:8px;">
            <strong>Diatomic Particle Motion</strong>
            <span class="mono" id="state-text">State: Gas</span>
          </div>
          <canvas id="particle-canvas" width="280" height="200"></canvas>
          <div style="margin-top:14px;">
            <label for="temp-slider" style="display:flex;justify-content:space-between;font-size:13px;font-weight:600;">
              <span>Temperature Control</span>
              <span class="mono" id="temp-readout">20 °C (r.t.p.)</span>
            </label>
            <input id="temp-slider" type="range" min="-120" max="220" value="20" />
            <div class="btn-row" style="margin-top:8px;">
              <button type="button" id="btn-rtp">Reset to r.t.p. (20 °C)</button>
              <button type="button" id="btn-warm">Warm (195 °C)</button>
              <button type="button" id="btn-cool">Cool (−110 °C)</button>
            </div>
          </div>
          <p id="why-rtp" style="margin:14px 0 0;font-size:13px;color:var(--muted);"></p>
        </div>
      </div>
    </section>

    <section id="reactivity" class="card">
      <p style="margin:0;font-size:12px;color:var(--accent);font-weight:600;">02. Atomic Structure &amp; Down-Group Trends</p>
      <h2 style="margin:4px 0 8px;font-size:22px;">Why Reactivity Decreases Down Group VII</h2>
      <p style="margin:0 0 14px;color:var(--muted);font-size:14px;">Compare electron shells and test how strongly each nucleus pulls in an 8th outer electron.</p>
      <div class="btn-row" id="bohr-atoms" style="margin-bottom:14px;"></div>
      <div class="box">
        <div style="display:flex;justify-content:space-between;align-items:center;gap:12px;flex-wrap:wrap;margin-bottom:12px;">
          <div>
            <p id="bohr-meta" style="margin:0;font-size:12px;color:var(--muted);"></p>
            <strong id="bohr-title" style="font-size:16px;"></strong>
          </div>
          <button type="button" class="primary" id="btn-test-gain">Test Electron Gain</button>
        </div>
        <div style="text-align:center;background:#ffffff;border:1px solid var(--border);border-radius:10px;padding:14px;">
          <p id="bohr-radius" class="mono" style="margin:0 0 6px;font-size:12px;color:var(--muted);"></p>
          <svg id="bohr-svg" viewBox="0 0 380 220" width="340" height="195" aria-label="Bohr shell electron gain diagram"></svg>
          <p id="bohr-caption" style="margin:6px 0 0;font-size:13px;font-weight:600;"></p>
        </div>
        <p id="bohr-why" style="margin:12px 0 0;font-size:13px;color:var(--muted);"></p>
      </div>
    </section>

    <section id="displacement" class="card">
      <h2 style="margin:0 0 8px;font-size:22px;">Halogen Displacement Test Bench</h2>
      <p style="margin:0 0 16px;color:var(--muted);font-size:14px;">A more reactive halogen displaces a less reactive halogen from its aqueous halide salt. Reactivity order: <span class="mono">Cl₂ &gt; Br₂ &gt; I₂</span></p>
      <div class="grid-2">
        <div class="box" style="text-align:center;display:flex;flex-direction:column;justify-content:space-between;align-items:center;">
          <div style="width:100%;display:flex;justify-content:space-between;font-size:12px;color:var(--muted);">
            <span id="tube-salt-label">Tube: KBr(aq)</span>
            <span id="tube-dropper-label">Dropper: Cl₂(aq)</span>
          </div>
          <svg id="disp-tube-svg" viewBox="0 0 200 220" width="190" height="210" aria-label="Displacement test tube"></svg>
          <div style="width:100%;padding-top:10px;border-top:1px solid var(--border);">
            <p style="margin:0;font-size:12px;color:var(--muted);">Observed Solution Colour</p>
            <strong id="disp-colour-label" style="font-size:14px;">Colourless halide solution (ready to test)</strong>
          </div>
        </div>
        <div style="display:flex;flex-direction:column;gap:14px;">
          <div class="box">
            <p style="margin:0 0 8px;font-size:12px;font-weight:700;color:var(--muted);">Reaction Matrix (click any cell to load reagents)</p>
            <div style="overflow-x:auto;">
              <table class="matrix-table">
                <thead>
                  <tr>
                    <th style="text-align:left;">Halogen \ Halide</th>
                    <th class="mono" style="text-align:center;">KCl(aq)</th>
                    <th class="mono" style="text-align:center;">KBr(aq)</th>
                    <th class="mono" style="text-align:center;">KI(aq)</th>
                  </tr>
                </thead>
                <tbody id="disp-matrix-body"></tbody>
              </table>
            </div>
          </div>
          <div>
            <p style="margin:0 0 6px;font-size:12px;font-weight:700;color:var(--muted);">1. Choose Halogen Water to Add</p>
            <div class="segmented" id="disp-halogens"></div>
          </div>
          <div>
            <p style="margin:0 0 6px;font-size:12px;font-weight:700;color:var(--muted);">2. Choose Aqueous Halide Salt in Tube</p>
            <div class="segmented" id="disp-halides"></div>
          </div>
          <label class="starch-card" for="disp-starch">
            <div>
              <div style="font-size:14px;font-weight:600;">Add Starch Indicator</div>
              <div style="font-size:12px;color:var(--muted);">Turns deep blue-black whenever aqueous iodine (I₂) is present</div>
            </div>
            <input id="disp-starch" type="checkbox" style="width:16px;height:16px;accent-color:var(--accent);" />
          </label>
          <div class="btn-row">
            <button type="button" class="primary" id="btn-run-disp">Pour &amp; Test</button>
            <button type="button" id="btn-reset-disp">Reset Tube</button>
          </div>
          <div class="box" id="disp-result"></div>
        </div>
      </div>
    </section>

    <section id="trends" class="card">
      <h2 style="margin:0 0 8px;font-size:22px;">Group VII Data &amp; Trends</h2>
      <div style="overflow-x:auto;">
        <table>
          <thead>
            <tr><th>Element</th><th>Formula</th><th>State at r.t.p.</th><th>Colour at r.t.p.</th><th>m.p. (°C)</th><th>b.p. (°C)</th></tr>
          </thead>
          <tbody id="trends-tbody"></tbody>
        </table>
      </div>
    </section>

    <section id="quiz" class="card">
      <div style="display:flex;justify-content:space-between;align-items:center;gap:12px;margin-bottom:12px;">
        <h2 style="margin:0;font-size:22px;">Predict the Mystery Element</h2>
        <span class="mono" id="quiz-score" style="font-weight:700;">Score: 0 / 6</span>
      </div>
      <div id="quiz-container" class="box"></div>
    </section>
  </main>

  <script>
    const DATA = ${embeddedData};
    let currentHalogen = 'Cl2';
    let currentTemp = 20;
    let bohrAtom = 'Cl2';
    let bohrGained = false;
    let dispHalogen = 'Cl2';
    let dispHalide = 'KBr';
    let dispStarch = false;
    let dispTestedPair = null;
    let dispTestedMap = {};
    let qIndex = 0;
    let qScore = 0;
    let qAnswered = false;

    function getState(id, t) {
      const h = DATA.halogens[id];
      if (t < h.meltingPointC) return 'Solid';
      if (t < h.boilingPointC) return 'Liquid';
      return 'Gas';
    }

    function renderExplorer() {
      const h = DATA.halogens[currentHalogen];
      const st = getState(currentHalogen, currentTemp);
      document.getElementById('sample-title').textContent = h.name + ' (' + h.formula + ')';
      document.getElementById('temp-badge').textContent = currentTemp + ' °C';
      document.getElementById('temp-readout').textContent = currentTemp + ' °C' + (currentTemp === 20 ? ' (r.t.p.)' : '');
      document.getElementById('state-text').textContent = 'State: ' + st;
      document.getElementById('why-rtp').textContent = h.whyAtRtp;

      let label = h.colourAtRtp;
      if (currentTemp !== 20) {
        if (currentHalogen === 'I2' && st === 'Gas') label = 'Purple vapour (gas)';
        else if (currentHalogen === 'I2' && currentTemp >= 60 && st === 'Solid') label = 'Grey-black solid (subliming purple vapour)';
        else label = st + ' ' + h.name.toLowerCase();
      }
      document.getElementById('sample-label').textContent = label;

      const svg = document.getElementById('flask-svg');
      const cols = h.specimenColors;
      let inner = '';
      if (st === 'Gas' || (currentHalogen === 'Br2' && currentTemp >= 0) || (currentHalogen === 'I2' && currentTemp >= 60)) {
        inner += '<rect x="30" y="25" width="160" height="150" fill="' + cols.gas + '" opacity="' + (st === 'Gas' ? 0.45 : 0.25) + '" />';
      }
      if (st === 'Liquid') {
        inner += '<rect x="30" y="135" width="160" height="45" fill="' + cols.liquid + '" opacity="0.9" />';
      }
      if (st === 'Solid') {
        inner += '<polygon points="60,175 78,154 96,166 112,150 132,168 156,175" fill="' + cols.solid + '" />';
      }
      svg.innerHTML =
        '<defs><clipPath id="fc"><path d="M90 28 L90 66 L44 148 Q38 164 52 175 L168 175 Q182 164 176 148 L130 66 L130 28 Z"/></clipPath></defs>' +
        '<g clip-path="url(#fc)"><rect x="30" y="25" width="160" height="155" fill="#ffffff"/>' + inner + '</g>' +
        '<rect x="86" y="16" width="48" height="14" rx="2" fill="#475569"/>' +
        '<path d="M90 28 L90 66 L44 148 Q38 164 52 175 L168 175 Q182 164 176 148 L130 66 L130 28" fill="none" stroke="#64748b" stroke-width="3"/>';

      document.querySelectorAll('#halogen-buttons button').forEach(btn => {
        btn.classList.toggle('active', btn.dataset.id === currentHalogen);
      });
    }

    const hb = document.getElementById('halogen-buttons');
    ['Cl2', 'Br2', 'I2'].forEach(id => {
      const btn = document.createElement('button');
      btn.textContent = DATA.halogens[id].name + ' (' + DATA.halogens[id].formula + ')';
      btn.dataset.id = id;
      btn.onclick = () => { currentHalogen = id; renderExplorer(); };
      hb.appendChild(btn);
    });

    const slider = document.getElementById('temp-slider');
    slider.oninput = (e) => { currentTemp = Number(e.target.value); renderExplorer(); };
    document.getElementById('btn-rtp').onclick = () => { currentTemp = 20; slider.value = '20'; renderExplorer(); };
    document.getElementById('btn-warm').onclick = () => { currentTemp = 195; slider.value = '195'; renderExplorer(); };
    document.getElementById('btn-cool').onclick = () => { currentTemp = -110; slider.value = '-110'; renderExplorer(); };

    // Particle canvas animation
    const canvas = document.getElementById('particle-canvas');
    const ctx = canvas.getContext('2d');
    const pts = Array.from({ length: 18 }, (_, i) => ({
      x: 40 + (i % 6) * 38,
      y: 120 + Math.floor(i / 6) * 24,
      vx: (Math.random() - 0.5) * 2.2,
      vy: (Math.random() - 0.5) * 2.2,
      a: Math.random() * 6.28,
      hx: 40 + (i % 6) * 38,
      hy: 120 + Math.floor(i / 6) * 24
    }));
    let tick = 0;
    function loop() {
      ctx.clearRect(0, 0, 280, 200);
      const st = getState(currentHalogen, currentTemp);
      const cols = DATA.halogens[currentHalogen].specimenColors;
      pts.forEach((p, idx) => {
        if (st === 'Solid') {
          p.x = p.hx + Math.sin(tick * 0.2 + idx) * 1.5;
          p.y = p.hy + Math.cos(tick * 0.2 + idx) * 1.5;
        } else if (st === 'Liquid') {
          p.x += p.vx * 0.8; p.y += p.vy * 0.8;
          if (p.x < 18 || p.x > 262) p.vx *= -1;
          if (p.y < 105 || p.y > 186) p.vy *= -1;
          p.y = Math.max(105, Math.min(186, p.y));
        } else {
          p.x += p.vx * 1.7; p.y += p.vy * 1.7;
          if (p.x < 18 || p.x > 262) p.vx *= -1;
          if (p.y < 18 || p.y > 182) p.vy *= -1;
        }
        ctx.fillStyle = st === 'Gas' ? cols.gas : st === 'Liquid' ? cols.liquid : cols.solid;
        ctx.strokeStyle = '#334155';
        ctx.beginPath(); ctx.arc(p.x - 5, p.y, 6, 0, 6.28); ctx.fill(); ctx.stroke();
        ctx.beginPath(); ctx.arc(p.x + 5, p.y, 6, 0, 6.28); ctx.fill(); ctx.stroke();
      });
      tick++;
      requestAnimationFrame(loop);
    }
    loop();

    // Displacement section
    function evalDisplacement(halogenId, halideId, withStarch) {
      const h = DATA.halogens[halogenId];
      const salt = DATA.halides[halideId];
      const target = DATA.halogens[salt.halideHalogenId];
      const reacts = h.reactivityRank < target.reactivityRank;
      if (reacts) {
        const isBr = target.id === 'Br2';
        const iodinePresent = !isBr;
        const starchHit = withStarch && iodinePresent;
        return {
          reacts: true,
          colorHex: starchHit ? '#1E1B4B' : isBr ? '#D97706' : '#7C2D12',
          colorLabel: starchHit ? 'Deep blue-black (starch + I₂)' : isBr ? 'Orange-brown solution' : 'Red-brown / dark brown solution',
          shortLabel: starchHit ? 'Blue-black' : isBr ? 'Orange-brown' : 'Red-brown',
          headline: '✓ ' + h.name + ' displaces ' + target.name.toLowerCase(),
          eq: h.formula + '(aq) + 2' + salt.id + '(aq) → 2K' + h.symbol + '(aq) + ' + target.formula + '(aq)',
          obs: starchHit
            ? 'Aqueous iodine (I₂) forms and reacts with starch indicator, turning deep blue-black.'
            : 'The colourless ' + salt.formula + ' solution turns ' + (isBr ? 'orange-brown' : 'red-brown / dark brown') + '.',
          why: h.name + ' is higher up Group VII and attracts electrons more strongly than ' + target.name.toLowerCase() + '.'
        };
      }
      const iodinePresent = halogenId === 'I2';
      const starchHit = withStarch && iodinePresent;
      return {
        reacts: false,
        colorHex: starchHit ? '#1E1B4B' : halogenId === 'Cl2' ? '#ECFCCB' : halogenId === 'Br2' ? '#FDE68A' : '#D6B48F',
        colorLabel: starchHit ? 'Deep blue-black (added I₂ + starch, no reaction)' : halogenId === 'Cl2' ? 'Very pale yellow-green (no new product)' : halogenId === 'Br2' ? 'Pale orange tint (no reaction)' : 'Pale brown tint (no reaction)',
        shortLabel: starchHit ? 'No rxn (I₂+starch)' : 'No reaction',
        headline: '— No displacement reaction',
        eq: h.formula + '(aq) + ' + salt.id + '(aq) → No reaction',
        obs: starchHit
          ? 'No displacement occurs, but because aqueous iodine (I₂) was added directly, the starch indicator turns deep blue-black.'
          : 'No displacement occurs. Only the diluted colour of the added halogen water is seen.',
        why: h.name + ' is not more reactive than ' + target.name.toLowerCase() + ', so it cannot displace ' + target.symbol + '⁻ ions.'
      };
    }

    function renderDisplacement() {
      const h = DATA.halogens[dispHalogen];
      const salt = DATA.halides[dispHalide];
      const out = dispTestedPair ? evalDisplacement(dispTestedPair.halogen, dispTestedPair.halide, dispStarch) : null;
      const liquidColor = out ? out.colorHex : '#F8FAFC';

      document.getElementById('tube-salt-label').textContent = 'Tube: ' + salt.formula;
      document.getElementById('tube-dropper-label').textContent = 'Dropper: ' + h.formula + '(aq)';
      document.getElementById('disp-colour-label').textContent = out ? out.colorLabel : 'Colourless halide solution (ready to test)';

      const tubeSvg = document.getElementById('disp-tube-svg');
      tubeSvg.innerHTML =
        '<defs><clipPath id="dtube"><path d="M74 70 L74 166 A26 26 0 0 0 126 166 L126 70 Z"/></clipPath></defs>' +
        '<rect x="44" y="196" width="112" height="8" rx="3" fill="#CBD5E1"/>' +
        '<g clip-path="url(#dtube)"><rect x="70" y="70" width="60" height="126" fill="#FFFFFF"/><rect x="70" y="116" width="60" height="82" fill="' + liquidColor + '"/></g>' +
        '<path d="M70 66 L74 70 L74 166 A26 26 0 0 0 126 166 L126 70 L130 66" fill="none" stroke="#64748B" stroke-width="3"/>';

      const mBody = document.getElementById('disp-matrix-body');
      mBody.innerHTML = '';
      ['Cl2', 'Br2', 'I2'].forEach(hid => {
        const row = document.createElement('tr');
        const th = document.createElement('th');
        th.className = 'mono';
        th.style.textAlign = 'left';
        th.textContent = DATA.halogens[hid].formula + '(aq)';
        row.appendChild(th);
        ['KCl', 'KBr', 'KI'].forEach(sid => {
          const td = document.createElement('td');
          const btn = document.createElement('button');
          const key = hid + '-' + sid;
          const isSel = dispHalogen === hid && dispHalide === sid;
          const cellOut = dispTestedMap[key] ? evalDisplacement(hid, sid, dispStarch) : null;
          btn.type = 'button';
          btn.className = 'matrix-cell' + (isSel ? ' selected' : cellOut ? (cellOut.reacts ? ' reacts' : ' no-rxn') : '');
          btn.textContent = cellOut ? cellOut.shortLabel : 'Untested';
          btn.onclick = () => {
            dispHalogen = hid;
            dispHalide = sid;
            dispTestedPair = dispTestedMap[key] ? { halogen: hid, halide: sid } : null;
            renderDisplacement();
          };
          td.appendChild(btn);
          row.appendChild(td);
        });
        mBody.appendChild(row);
      });

      const box = document.getElementById('disp-result');
      if (out) {
        box.innerHTML = '<strong>' + out.headline + '</strong>' +
          '<p class="mono" style="margin:8px 0;font-size:13px;">' + out.eq + '</p>' +
          '<p style="margin:0 0 6px;font-size:13px;"><strong>Observation:</strong> ' + out.obs + '</p>' +
          '<p style="margin:0;font-size:13px;color:var(--muted);"><strong>Why this happens:</strong> ' + out.why + '</p>';
      } else {
        box.innerHTML = '<p style="margin:0;font-size:13px;color:var(--muted);">Click <strong>Pour &amp; Test</strong> to add ' + h.name.toLowerCase() + ' water into colourless ' + salt.formula + ' and observe whether displacement occurs.</p>';
      }

      document.querySelectorAll('#disp-halogens button').forEach(b => b.classList.toggle('active', b.dataset.id === dispHalogen));
      document.querySelectorAll('#disp-halides button').forEach(b => b.classList.toggle('active', b.dataset.id === dispHalide));
    }

    ['Cl2', 'Br2', 'I2'].forEach(id => {
      const b = document.createElement('button');
      b.className = 'mono';
      b.textContent = DATA.halogens[id].formula + '(aq)';
      b.dataset.id = id;
      b.onclick = () => {
        dispHalogen = id;
        const key = dispHalogen + '-' + dispHalide;
        dispTestedPair = dispTestedMap[key] ? { halogen: dispHalogen, halide: dispHalide } : null;
        renderDisplacement();
      };
      document.getElementById('disp-halogens').appendChild(b);
    });
    ['KCl', 'KBr', 'KI'].forEach(id => {
      const b = document.createElement('button');
      b.className = 'mono';
      b.textContent = id + '(aq)';
      b.dataset.id = id;
      b.onclick = () => {
        dispHalide = id;
        const key = dispHalogen + '-' + dispHalide;
        dispTestedPair = dispTestedMap[key] ? { halogen: dispHalogen, halide: dispHalide } : null;
        renderDisplacement();
      };
      document.getElementById('disp-halides').appendChild(b);
    });
    document.getElementById('disp-starch').onchange = (e) => { dispStarch = e.target.checked; renderDisplacement(); };
    document.getElementById('btn-run-disp').onclick = () => {
      const key = dispHalogen + '-' + dispHalide;
      dispTestedPair = { halogen: dispHalogen, halide: dispHalide };
      dispTestedMap[key] = true;
      renderDisplacement();
    };
    document.getElementById('btn-reset-disp').onclick = () => {
      dispTestedPair = null;
      dispTestedMap = {};
      dispStarch = false;
      document.getElementById('disp-starch').checked = false;
      renderDisplacement();
    };

    // Trends Table
    const tbody = document.getElementById('trends-tbody');
    ['F2', 'Cl2', 'Br2', 'I2', 'At2'].forEach(id => {
      const el = DATA.halogens[id];
      const tr = document.createElement('tr');
      tr.innerHTML = '<td><strong>' + el.name + '</strong></td><td class="mono">' + el.formula + '</td><td>' + el.stateAtRtp + '</td><td>' + el.colourAtRtp + '</td><td class="mono">' + el.meltingPointC + '</td><td class="mono">' + el.boilingPointC + '</td>';
      tbody.appendChild(tr);
    });

    // Quiz
    function renderQuiz() {
      const container = document.getElementById('quiz-container');
      document.getElementById('quiz-score').textContent = 'Score: ' + qScore + ' / ' + DATA.questions.length;
      if (qIndex >= DATA.questions.length) {
        container.innerHTML = '<h3 style="margin:0 0 8px;">Quiz Complete: ' + qScore + ' / ' + DATA.questions.length + '</h3>' +
          '<button type="button" class="primary" id="btn-restart-quiz">Play Again</button>';
        document.getElementById('btn-restart-quiz').onclick = () => { qIndex = 0; qScore = 0; qAnswered = false; renderQuiz(); };
        return;
      }
      const q = DATA.questions[qIndex];
      container.innerHTML = '<p style="margin:0 0 4px;font-size:12px;color:var(--accent);font-weight:600;">' + q.badge + '</p>' +
        '<h3 style="margin:0 0 10px;font-size:18px;">' + q.prompt + '</h3>' +
        '<ul style="margin:0 0 14px;padding-left:18px;font-size:13px;color:var(--muted);">' + q.clues.map(c => '<li>' + c + '</li>').join('') + '</ul>' +
        '<div id="q-opts" style="display:grid;gap:8px;"></div><div id="q-fb"></div>';
      const opts = document.getElementById('q-opts');
      q.options.forEach(opt => {
        const b = document.createElement('button');
        b.style.textAlign = 'left';
        b.textContent = opt.label;
        b.onclick = () => {
          if (qAnswered) return;
          qAnswered = true;
          const ok = opt.id === q.correctOptionId;
          if (ok) qScore++;
          document.getElementById('quiz-score').textContent = 'Score: ' + qScore + ' / ' + DATA.questions.length;
          const fb = document.getElementById('q-fb');
          fb.innerHTML = '<div class="feedback ' + (ok ? 'ok' : 'bad') + '"><strong>' + (ok ? '✓ Correct' : '✕ Not quite') + '</strong><p style="margin:6px 0 10px;font-size:13px;">' + q.explanation + '</p><button type="button" class="primary" id="btn-next-q">' + (qIndex + 1 >= DATA.questions.length ? 'See Final Score' : 'Next Mystery') + '</button></div>';
          document.getElementById('btn-next-q').onclick = () => { qIndex++; qAnswered = false; renderQuiz(); };
        };
        opts.appendChild(b);
      });
    }

    // Bohr Electron Gain section (Cl, Br, I)
    function renderBohr() {
      const h = DATA.halogens[bohrAtom];
      const radiiMap = { 3: [32, 52, 72], 4: [30, 46, 62, 78], 5: [28, 42, 56, 70, 84] };
      const radii = radiiMap[h.shells.length] || [32, 52, 72];
      const outerR = radii[radii.length - 1];
      const cx = 160, cy = 110, startX = 320, slotX = cx + outerR;
      document.getElementById('bohr-meta').textContent = 'Bohr Shell Model · Protons: +' + h.atomicNumber;
      document.getElementById('bohr-title').textContent = bohrGained
        ? h.ionName + ' (' + h.ionFormula + ') · Config ' + h.ionShells.join(',')
        : h.name + ' Atom (' + h.symbol + ') · Config ' + h.shells.join(',');
      document.getElementById('bohr-radius').textContent = 'Shells: ' + h.shells.length + ' · Radius: ' + h.covalentRadiusPm + ' pm';
      document.getElementById('bohr-caption').textContent = bohrGained
        ? '8 outer electrons · Full outer shell formed (' + h.ionFormula + ' halide ion)'
        : '7 outer electrons · Needs 1 electron for full outer shell';
      document.getElementById('bohr-why').textContent = 'Why this happens: ' + h.reactivityWhy;
      document.getElementById('btn-test-gain').textContent = bohrGained ? 'Reset Atom' : 'Test Electron Gain';

      let svgParts = '<line x1="' + (cx + 20) + '" y1="' + cy + '" x2="' + (bohrGained ? slotX : startX) + '" y2="' + cy + '" stroke="#64748b" stroke-width="1.6" stroke-dasharray="5 5"/>';
      h.shells.forEach((cnt, si) => {
        const r = radii[si];
        const isOut = si === h.shells.length - 1;
        svgParts += '<circle cx="' + cx + '" cy="' + cy + '" r="' + r + '" fill="none" stroke="' + (isOut ? '#0284c7' : '#94a3b8') + '" stroke-width="' + (isOut ? 2 : 1.2) + '"/>';
        if (!isOut) {
          for (let ei = 0; ei < cnt; ei++) {
            const ang = (ei / cnt) * 6.283;
            svgParts += '<circle cx="' + (cx + Math.cos(ang) * r) + '" cy="' + (cy + Math.sin(ang) * r) + '" r="2.3" fill="#475569"/>';
          }
        } else {
          for (let ei = 1; ei <= 7; ei++) {
            const ang = ei * (Math.PI / 4);
            svgParts += '<circle cx="' + (cx + Math.cos(ang) * r) + '" cy="' + (cy + Math.sin(ang) * r) + '" r="3.6" fill="#0369a1"/>';
          }
        }
      });
      svgParts += '<circle cx="' + slotX + '" cy="' + cy + '" r="5.5" fill="' + (bohrGained ? '#fee2e2' : '#f8fafc') + '" stroke="' + (bohrGained ? '#dc2626' : '#0284c7') + '" stroke-width="1.5" ' + (bohrGained ? '' : 'stroke-dasharray="2.5 2.5"') + '/>';
      svgParts += '<circle cx="' + cx + '" cy="' + cy + '" r="19" fill="#0f172a"/><text x="' + cx + '" y="' + (cy + 4) + '" text-anchor="middle" fill="#ffffff" font-size="11" font-weight="700">+' + h.atomicNumber + '</text>';
      const ex = bohrGained ? slotX : startX;
      svgParts += '<text x="' + ex + '" y="' + (cy - 12) + '" text-anchor="middle" fill="#dc2626" font-size="11" font-weight="700">e⁻</text><circle cx="' + ex + '" cy="' + cy + '" r="5.5" fill="#dc2626"/>';
      document.getElementById('bohr-svg').innerHTML = svgParts;
      document.querySelectorAll('#bohr-atoms button').forEach(b => b.classList.toggle('active', b.dataset.id === bohrAtom));
    }

    ['Cl2', 'Br2', 'I2'].forEach(id => {
      const b = document.createElement('button');
      b.textContent = DATA.halogens[id].name + ' (' + DATA.halogens[id].symbol + ')';
      b.dataset.id = id;
      b.onclick = () => { bohrAtom = id; bohrGained = false; renderBohr(); };
      document.getElementById('bohr-atoms').appendChild(b);
    });
    document.getElementById('btn-test-gain').onclick = () => { bohrGained = !bohrGained; renderBohr(); };

    renderExplorer();
    renderBohr();
    renderDisplacement();
    renderQuiz();
  </script>
</body>
</html>`;
}

export function downloadStandaloneHtml(): void {
  const html = buildStandaloneHtmlString();
  const blob = new Blob([html], { type: 'text/html;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = 'group-vii-halogens-igcse-0620.html';
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}
