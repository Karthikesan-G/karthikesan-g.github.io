/* ══════════════════════════════════════════════════
   ORBIT SCENE
   • Canvas fixed full-viewport, sits below terminal / hero text / nav
   • Two rings centred on the hero-right wrapper
   • Logos on three lanes, same speed, evenly spaced
   • Connector lines skip any route blocked by another logo
   • Glowing particles near ring paths
   • SVG logos in hexagon badges, always upright
══════════════════════════════════════════════════ */
(function(){
  const canvas = document.getElementById('orbitCanvas');
  canvas.style.position    = 'fixed';
  canvas.style.top         = '0';
  canvas.style.left        = '0';
  canvas.style.width       = '100vw';
  canvas.style.height      = '100vh';
  canvas.style.pointerEvents = 'none';
  canvas.style.zIndex      = '2'; /* below terminal(4), hero-left(5), nav(200) */

  const wrap   = document.getElementById('heroRight');
  const termEl = wrap.querySelector('.term-wrap');
  const DARK   = () => document.documentElement.getAttribute('data-theme') === 'dark';
  const ctx    = canvas.getContext('2d');

  /* Preload SVG logos + build inverted cache for dark-mode logos */
  const logoImages  = {};
  const invertedCache = {};
  const INVERT_LIST = ['aws.svg','spark.svg','scrapy.svg','fastapi.svg'];
  const LOGO_SIZE   = 24;

  CONFIG.orbitLogos.forEach(l => {
    const img = new Image();
    img.src   = `logos/${l.name}`;
    img.onload = () => {
      logoImages[l.name] = img;
      /* If this logo needs inversion, pre-render it to an offscreen canvas once */
      if (INVERT_LIST.includes(l.name)) {
        const oc  = document.createElement('canvas');
        oc.width  = LOGO_SIZE;
        oc.height = LOGO_SIZE;
        const octx = oc.getContext('2d');
        octx.filter = 'brightness(0) contrast(1.8) invert(1)';
        octx.drawImage(img, 0, 0, LOGO_SIZE, LOGO_SIZE);
        octx.filter = 'none';
        invertedCache[l.name] = oc; /* store the canvas, not an image */
      }
    };
  });

  let W, H, cx, cy, R1, R2;
  /* Boundary rects — logos fade when entering these zones */
  let navBottom = 0, heroBottom = 0, heroLeftRect = null, termRect2 = null;

  function resize() {
    W = canvas.width  = window.innerWidth;
    H = canvas.height = window.innerHeight;
    /* Centre on hero-right wrap, NOT the terminal — so orbit never floats */
    const wr = wrap.getBoundingClientRect();
    cx = wr.left + wr.width  / 2;
    cy = wr.top  + wr.height / 2;
    /* Derive R1/R2 from terminal size but centre stays on wrap */
    const tr = termEl.getBoundingClientRect();
    const diag = Math.sqrt(tr.width * tr.width + tr.height * tr.height) / 2;
    R1 = diag * 1.08;
    R2 = R1   * 1.72; /* cap so outer ring stays within visible area */
    /* hero divider bottom boundary */
    const heroFoot = document.querySelector('.hero-foot');
    heroBottom = heroFoot ? heroFoot.getBoundingClientRect().top : window.innerHeight;
    /* hero-left bounding box */
    const hl = document.querySelector('.hero-left');
    heroLeftRect = hl ? hl.getBoundingClientRect() : null;
    /* terminal rect */
    termRect2 = { x:tr.left, y:tr.top, w:tr.width, h:tr.height };
  }
  resize();
  window.addEventListener('resize', resize, { passive: true });
  window.addEventListener('scroll', resize, { passive: true });

  function accentRGB() { return DARK() ? [180, 245, 66] : [28, 109, 0]; }

  /* ── Logo placement
       All radScales ≥ 1.05 so logos never orbit inside terminal bounds.
       Three lanes between inner ring (1.10) and outer ring (1.66).     ── */
  const COUNT  = CONFIG.orbitLogos.length;
  const LANE_R = [1.10, 1.38, 1.66];

  const logoState = CONFIG.orbitLogos.map((l, i) => ({
    name: l.name, label: l.label,
    baseAngle: (i / COUNT) * Math.PI * 2 - Math.PI / 2,  /* equal angular spacing */
    radScale:  LANE_R[i % 3],                            /* neighbours alternate lanes */
    speed:     1,                                        /* same speed = spacing never changes */
    wobbleAmp: 0,
    wobblePhs: 0,
  }));

  /* Free-hanging lines attached to a logo */
  const DANGLERS = [
    { idx: 0,  off:  0.9, len: 50, phase: 0.0 },
    { idx: 4,  off: -1.1, len: 40, phase: 1.7 },
    { idx: 8,  off:  0.7, len: 55, phase: 3.1 },
    { idx: 11, off: -0.8, len: 45, phase: 4.4 },
  ];

  /* ── Particles — 60 % near inner ring, 40 % near outer ── */
  const particles = Array.from({ length: 34 }, () => {
    const ring   = Math.random() < 0.6 ? 1 : 2;
    const spread = (Math.random() - 0.5) * 0.20;
    return {
      a:       Math.random() * Math.PI * 2,
      ring,
      spread,
      speed:   0.35 + Math.random() * 0.55,
      size:    0.65 + Math.random() * 1.9,
      opacity: 0.28 + Math.random() * 0.48,
      phase:   Math.random() * Math.PI * 2,
    };
  });

  /* Hex in local translated coords */
  function hex(r) {
    ctx.beginPath();
    for (let i = 0; i < 6; i++) {
      const a = Math.PI / 6 + i * Math.PI / 3;
      i === 0
        ? ctx.moveTo(r * Math.cos(a), r * Math.sin(a))
        : ctx.lineTo(r * Math.cos(a), r * Math.sin(a));
    }
    ctx.closePath();
  }

  let t  = 0;
  const SPD = 0.0055;
  let ar = 180, ag = 245, ab = 66;

  function draw() {
    ctx.clearRect(0, 0, W, H);
    t += SPD;

    const wr = wrap.getBoundingClientRect();
    if (wr.bottom < 0 || wr.top > window.innerHeight) { requestAnimationFrame(draw); return; }

    /* cx/cy fixed to wrap centre, NOT terminal — orbit doesn't float */
    cx = wr.left + wr.width  / 2;
    cy = wr.top  + wr.height / 2;
    /* R still from terminal size */
    const tr = termEl.getBoundingClientRect();
    const diag = Math.sqrt(tr.width * tr.width + tr.height * tr.height) / 2;
    R1 = diag * 1.08;
    R2 = R1   * 1.72;
    const navEl = document.getElementById('nav');
    navBottom = navEl ? navEl.getBoundingClientRect().bottom : 72;
    const hf = document.querySelector('.hero-foot');
    heroBottom = hf ? hf.getBoundingClientRect().top : window.innerHeight;
    const hl = document.querySelector('.hero-left');
    heroLeftRect = hl ? hl.getBoundingClientRect() : null;
    termRect2 = { x:tr.left, y:tr.top, w:tr.width, h:tr.height };

    const isDark = DARK();
    ctx.save();
    ctx.beginPath();
    ctx.rect(0, 0, W, heroBottom);   /* anything below the hero divider is hidden */
    ctx.clip();
    [ar, ag, ab] = accentRGB();

    /* ── boundary alpha helper ──
       Soft dim near the nav (top) and hero divider (bottom); never fully invisible. */
    const FADE_BAND = 80;
    function boundaryAlpha(px, py) {
      const MIN = 0.25;                                   /* never fully invisible */
      const edge = Math.min(py - navBottom, heroBottom - py);
      if (edge >= FADE_BAND) return 1;
      const t = Math.max(0, edge / FADE_BAND);
      const s = t * t * (3 - 2 * t);                      /* smoothstep */
      return MIN + (1 - MIN) * s;
    }
    /* Rings use centre alpha so large radii don't get killed at top */
    const ringCentreAlpha = boundaryAlpha(cx, cy);

    /* 1. AMBIENT GLOW */
    const g1 = ctx.createRadialGradient(cx, cy, 0, cx, cy, R2 * 1.35);
    g1.addColorStop(0,    `rgba(${ar},${ag},${ab},${isDark ? .13 : .08})`);
    g1.addColorStop(0.45, `rgba(${ar},${ag},${ab},${isDark ? .06 : .035})`);
    g1.addColorStop(1,    'rgba(0,0,0,0)');
    ctx.fillStyle = g1;
    ctx.fillRect(cx - R2 * 1.5, cy - R2 * 1.5, R2 * 3, R2 * 3);

    const g2 = ctx.createRadialGradient(cx, cy, 0, cx, cy, R1 * 0.65);
    g2.addColorStop(0, `rgba(${ar},${ag},${ab},${isDark ? .10 : .06})`);
    g2.addColorStop(1, 'rgba(0,0,0,0)');
    ctx.fillStyle = g2;
    ctx.fillRect(cx - R1, cy - R1, R1 * 2, R1 * 2);

    /* 2. CIRCLES — inner uses centre alpha, outer fades segment-by-segment */
    function drawFadedCircle(r, baseAlpha, lw, dash) {
      const alpha = ringCentreAlpha * baseAlpha;
      if (alpha <= 0.005) return;
      ctx.beginPath(); ctx.arc(cx, cy, r, 0, Math.PI * 2);
      ctx.setLineDash(dash || []);
      ctx.strokeStyle = `rgba(${ar},${ag},${ab},${alpha})`;
      ctx.lineWidth   = lw;
      ctx.stroke();
      ctx.setLineDash([]);
    }

    /* Outer ring drawn as short arc segments so it fades at the boundaries */
    function drawSegmentedCircle(r, baseAlpha, lw) {
      const SEGS = 120;
      for (let s = 0; s < SEGS; s++) {
        const a0 = (s / SEGS) * Math.PI * 2;
        const a1 = ((s + 1) / SEGS) * Math.PI * 2;
        const midY = cy + r * Math.sin((a0 + a1) / 2);
        const bA = boundaryAlpha(cx, midY);
        const alpha = bA * baseAlpha;
        if (alpha <= 0.005) continue;
        ctx.beginPath();
        ctx.arc(cx, cy, r, a0, a1);
        ctx.strokeStyle = `rgba(${ar},${ag},${ab},${alpha})`;
        ctx.lineWidth   = lw;
        ctx.stroke();
      }
    }

    drawFadedCircle(R1,        isDark ? .18 : .13, 1.0);        /* inner — centre alpha */
    drawSegmentedCircle(R2,    isDark ? .14 : .11, 1.0);         /* outer — fades at boundaries */
    drawSegmentedCircle(R2 * 0.87, isDark ? .07 : .05, 0.7);    /* inner faint — same */

    /* 3. LOGO POSITIONS for this frame */
    const logoPos = logoState.map((ls, i) => {
      const angle  = ls.baseAngle + t;
      const wobble = 1 + ls.wobbleAmp * Math.sin(t * 0.6 + ls.wobblePhs);
      const r      = R1 * ls.radScale * wobble;
      return { ls, lx: cx + r * Math.cos(angle), ly: cy + r * Math.sin(angle) };
    });

    /* 4. CONNECTORS — trimmed to hex edge, skipped if they'd cross another logo */
    const HR = 28, CLEAR = HR + 8;
    function blocked(x1, y1, x2, y2, skipA, skipB) {
      const dx = x2 - x1, dy = y2 - y1, L2 = dx*dx + dy*dy || 1;
      for (const c of logoPos) {
        if (c === skipA || c === skipB) continue;
        let u = ((c.lx - x1) * dx + (c.ly - y1) * dy) / L2;
        u = Math.max(0, Math.min(1, u));
        const px = x1 + u * dx - c.lx, py = y1 + u * dy - c.ly;
        if (px*px + py*py < CLEAR * CLEAR) return true;
      }
      return false;
    }

    const CD = R1 * 1.6;
    for (let i = 0; i < logoPos.length; i++) {
      for (let j = i + 1; j < logoPos.length; j++) {
        const a = logoPos[i], b = logoPos[j];
        const dx = b.lx - a.lx, dy = b.ly - a.ly;
        const d  = Math.sqrt(dx*dx + dy*dy);
        if (d > CD || d < HR * 2.5) continue;
        const ux = dx / d, uy = dy / d;
        const x1 = a.lx + ux * (HR + 2), y1 = a.ly + uy * (HR + 2);
        const x2 = b.lx - ux * (HR + 2), y2 = b.ly - uy * (HR + 2);
        if (blocked(x1, y1, x2, y2, a, b)) continue;
        const al = (1 - d / CD) * (isDark ? .11 : .08) * boundaryAlpha((x1+x2)/2, (y1+y2)/2);
        if (al <= 0.005) continue;
        ctx.beginPath(); ctx.moveTo(x1, y1); ctx.lineTo(x2, y2);
        ctx.strokeStyle = `rgba(${ar},${ag},${ab},${al})`;
        ctx.lineWidth = 0.8; ctx.stroke();
      }
    }

    /* 4b. DANGLING LINES — start at hex edge, skipped if they'd hit a logo */
    DANGLERS.forEach(dg => {
      const p = logoPos[dg.idx];
      if (!p) return;
      const dir = Math.atan2(p.ly - cy, p.lx - cx) + dg.off + 0.25 * Math.sin(t * 0.8 + dg.phase);
      const len = dg.len * (1 + 0.1 * Math.sin(t * 1.1 + dg.phase));
      const sx = p.lx + (HR + 2) * Math.cos(dir), sy = p.ly + (HR + 2) * Math.sin(dir);
      const ex = sx + len * Math.cos(dir),        ey = sy + len * Math.sin(dir);
      if (blocked(sx, sy, ex, ey, p, null)) return;
      const bA = boundaryAlpha((sx + ex) / 2, (sy + ey) / 2);
      if (bA <= 0.01) return;
      const a0 = (isDark ? .20 : .14) * bA;
      const g = ctx.createLinearGradient(sx, sy, ex, ey);
      g.addColorStop(0, `rgba(${ar},${ag},${ab},${a0})`);
      g.addColorStop(1, `rgba(${ar},${ag},${ab},0)`);
      ctx.beginPath(); ctx.moveTo(sx, sy); ctx.lineTo(ex, ey);
      ctx.strokeStyle = g; ctx.lineWidth = 0.8; ctx.stroke();
      ctx.beginPath(); ctx.arc(ex, ey, 1.6, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(${ar},${ag},${ab},${a0 * 0.6})`; ctx.fill();
    });

    /* 5. PARTICLES */
    particles.forEach(p => {
      p.a += SPD * p.speed * 0.68;
      const baseR = p.ring === 1 ? R1 : R2;
      const r     = baseR * (1 + p.spread);
      const px    = cx + r * Math.cos(p.a);
      const py    = cy + r * Math.sin(p.a);
      const bAlpha = boundaryAlpha(px, py);
      if (bAlpha <= 0.01) return;
      const twk = 0.35 + 0.65 * Math.abs(Math.sin(t * 1.55 + p.phase));
      const al  = p.opacity * twk * bAlpha;
      const pg  = ctx.createRadialGradient(px, py, 0, px, py, p.size * 5);
      pg.addColorStop(0, `rgba(${ar},${ag},${ab},${al * 0.5})`);
      pg.addColorStop(1, 'rgba(0,0,0,0)');
      ctx.fillStyle = pg; ctx.beginPath(); ctx.arc(px, py, p.size * 5, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = `rgba(${ar},${ag},${ab},${al})`;
      ctx.beginPath(); ctx.arc(px, py, p.size, 0, Math.PI * 2); ctx.fill();
    });

    /* 6. LOGOS */
    logoPos.sort((a, b) => a.ly - b.ly);
    logoPos.forEach(({ ls, lx, ly }) => {
      const R   = 28;
      const bA  = boundaryAlpha(lx, ly);
      if (bA <= 0.01) return;

      const isGlassy = false;

      ctx.save();
      ctx.globalAlpha = bA;
      ctx.translate(lx, ly);

      /* glow halo */
      const hg = ctx.createRadialGradient(0, 0, 0, 0, 0, R * 2.6);
      hg.addColorStop(0, `rgba(${ar},${ag},${ab},${isGlassy ? .05 : (isDark ? .13 : .09)})`);
      hg.addColorStop(1, 'rgba(0,0,0,0)');
      ctx.fillStyle = hg; hex(R * 2.6); ctx.fill();

      /* hex body */
      hex(R);
      if (isGlassy) {
        ctx.fillStyle = isDark
          ? `rgba(30,30,26,${0.45 + bA * 0.3})`
          : `rgba(240,240,235,${0.5 + bA * 0.3})`;
      } else {
        const bg = ctx.createLinearGradient(-R, -R, R, R);
        isDark
          ? (bg.addColorStop(0, 'rgba(62,62,55,0.96)'),   bg.addColorStop(1, 'rgba(14,14,11,0.98)'))
          : (bg.addColorStop(0, 'rgba(255,255,253,0.97)'), bg.addColorStop(1, 'rgba(230,230,224,0.95)'));
        ctx.fillStyle = bg;
      }
      ctx.fill();

      /* accent border */
      hex(R);
      ctx.strokeStyle = `rgba(${ar},${ag},${ab},${isGlassy ? .18 : .42})`; ctx.lineWidth = 1.4; ctx.stroke();

      /* top highlight */
      if (!isGlassy) {
        hex(R - 1);
        ctx.strokeStyle = isDark ? 'rgba(255,255,255,0.13)' : 'rgba(255,255,255,0.8)';
        ctx.lineWidth = 1; ctx.stroke();
      }

      /* SVG logo — pre-cached inverted version used in dark mode, zero filter cost */
      if (!isGlassy) {
        const img = logoImages[ls.name];
        if (img && img.complete && img.naturalWidth > 0) {
          const useInverted = DARK() && INVERT_LIST.includes(ls.name);
          const src = useInverted ? (invertedCache[ls.name] || img) : img;
          ctx.drawImage(src, -12, -12, 24, 24);
        } else {
          ctx.font = 'bold 12px JetBrains Mono,monospace';
          ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
          ctx.fillStyle = `rgba(${ar},${ag},${ab},.92)`;
          ctx.fillText((ls.label || ls.name).charAt(0).toUpperCase(), 0, 0);
        }
      }

      ctx.restore();
    });

    ctx.restore();
    requestAnimationFrame(draw);
  }

  setTimeout(() => { resize(); draw(); }, 300);
})();
