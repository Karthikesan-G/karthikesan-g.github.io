/* ── TERMINAL TYPEWRITER ── */
(function(){
  const body  = document.getElementById('termBody');
  const lines = CONFIG.terminal;

  const LINE_PX  = Math.round(1.75 * 0.68 * 16);
  const VISIBLE  = 11;
  const PAD_TOP  = Math.round(1.1 * 16);
  const PAD_BOT  = Math.round(1.3 * 16);
  const TERM_H   = VISIBLE * LINE_PX + PAD_TOP + PAD_BOT;
  const TRIM_AT  = VISIBLE - 2; /* trim earlier so bottom padding is always clear */
  body.style.height    = TERM_H + 'px';
  body.style.minHeight = TERM_H + 'px';
  body.style.maxHeight = TERM_H + 'px';
  body.style.overflow  = 'hidden';
  body.style.position  = 'relative';

  const CHAR_MS    = 26;
  const LINE_PAUSE = 100;
  const CMD_PAUSE  = 440;
  const LOOP_PAUSE = 1200;
  const FADE_MS    = 400;

  let lineEl = null, cursorEl = null;
  let allLines = [];

  const makeCursor = () => {
    const c = document.createElement('span');
    c.className = 'term-cursor';
    return c;
  };

  function trimIfFull() {
    if (allLines.length < TRIM_AT) return;
    const oldest = allLines.shift();
    /* if the next sibling in DOM is a gap span, remove it too */
    const nextSib = oldest.nextSibling;
    const gapEl = (nextSib && nextSib.classList && nextSib.classList.contains('term-line') && nextSib.textContent === '')
      ? nextSib : null;
    oldest.style.transition = 'opacity 0.22s ease, max-height 0.24s ease, margin 0.24s ease';
    oldest.style.overflow   = 'hidden';
    oldest.style.maxHeight  = (oldest.offsetHeight || LINE_PX) + 'px';
    if (gapEl) {
      gapEl.style.transition = 'opacity 0.22s ease, max-height 0.24s ease';
      gapEl.style.overflow   = 'hidden';
      gapEl.style.maxHeight  = (gapEl.offsetHeight || LINE_PX) + 'px';
    }
    requestAnimationFrame(() => {
      oldest.style.opacity      = '0';
      oldest.style.maxHeight    = '0';
      oldest.style.marginBottom = '0';
      if (gapEl) {
        gapEl.style.opacity      = '0';
        gapEl.style.maxHeight    = '0';
        gapEl.style.marginBottom = '0';
      }
      setTimeout(() => {
        if (oldest.parentNode) oldest.parentNode.removeChild(oldest);
        if (gapEl && gapEl.parentNode) gapEl.parentNode.removeChild(gapEl);
      }, 260);
    });
  }

  function appendLine(type) {
    if (cursorEl && cursorEl.parentNode) cursorEl.parentNode.removeChild(cursorEl);
    trimIfFull();
    const span = document.createElement('span');
    span.className = 'term-line' +
      (type==='cmd' ? ' cmd' : type==='accent' ? ' accent-line' : type==='gap' ? '' : ' out');
    body.appendChild(span);
    allLines.push(span);
    return span;
  }

  function typeChars(text, onDone) {
    let i = 0;
    function tick() {
      if (i < text.length) {
        const txt = document.createTextNode(text[i]);
        if (cursorEl && cursorEl.parentNode === lineEl) lineEl.insertBefore(txt, cursorEl);
        else lineEl.appendChild(txt);
        i++;
        setTimeout(tick, CHAR_MS + (Math.random() * 14 - 7));
      } else {
        setTimeout(onDone, LINE_PAUSE);
      }
    }
    tick();
  }

  function runLines(idx) {
    if (idx >= lines.length) {
      /* fade out smoothly, then wipe and restart */
      body.style.transition = `opacity ${FADE_MS}ms ease`;
      body.style.opacity    = '0';
      setTimeout(() => {
        if (cursorEl && cursorEl.parentNode) cursorEl.parentNode.removeChild(cursorEl);
        body.innerHTML = '';
        allLines  = [];
        cursorEl  = null;
        lineEl    = null;
        /* fade back in before typing starts */
        body.style.opacity = '0';
        body.style.transition = `opacity ${FADE_MS}ms ease`;
        setTimeout(() => {
          body.style.opacity = '1';
          setTimeout(() => runLines(0), FADE_MS);
        }, LOOP_PAUSE);
      }, FADE_MS);
      return;
    }

    const def  = lines[idx];
    const next = () => runLines(idx + 1);

    if (def.type === 'gap') {
      appendLine('gap');
      setTimeout(next, 55);
      return;
    }

    lineEl   = appendLine(def.type);
    cursorEl = makeCursor();
    lineEl.appendChild(cursorEl);

    setTimeout(() => typeChars(def.text, next), def.type === 'cmd' ? CMD_PAUSE : 0);
  }

  setTimeout(() => runLines(0), 900);
})();
