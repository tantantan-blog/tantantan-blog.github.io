(() => {
  const tide = document.querySelector('.tide');
  const main = document.querySelector('main');
  const jump = document.querySelector('.flying-fish');
  const pond = jump?.querySelector('canvas');
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  const {sin, cos, PI} = Math;
  const whales = [];
  let sprite, width, height, gutter, seaWidth, pondWidth, line;
  let frame, last, seconds = 0, takeoff = -5, nextJump = .8;
  let inView = Boolean(jump);

  // Sample the silhouette only once. Bend thin strips of the texture to beat the tail.
  function whaleTexture() {
    const canvas = document.createElement('canvas');
    canvas.width = 500;
    canvas.height = 210;
    const pen = canvas.getContext('2d');
    const path = new Path2D('M84 101 Q158 98 209 75 Q216 57 236 49 Q236 62 259 62 C339 39 417 24 470 60 C517 94 460 150 376 150 Q342 151 320 147 Q297 180 248 190 L274 144 Q160 126 84 111 Q56 151 9 147 Q15 123 50 105 Q14 86 7 55 Q56 58 84 101 Z');
    pen.font = 'bold 13px monospace';
    pen.textAlign = 'center';
    pen.textBaseline = 'middle';
    const chars = '01*+:=~';
    for (let y = 5; y < 210; y += 12) {
      for (let x = 5; x < 500; x += 9) {
        if (!pen.isPointInPath(path, x, y)) continue;
        pen.fillStyle = y < 112 ? '#6298c6' : '#91bfde';
        pen.fillText(chars[(x + y * 3) % chars.length], x, y);
      }
    }
    pen.clearRect(420, 84, 16, 16);
    pen.fillStyle = '#337aa9';
    pen.beginPath();
    pen.arc(428, 92, 6, 0, 2 * PI);
    pen.fill();
    return canvas;
  }

  function swim(whale, index) {
    const phase = seconds * .19 + (index ? 3.9 : .75);
    const cx = gutter * .5 + (gutter - seaWidth) * .35 * sin(phase);
    const x = (index ? width - cx : cx) - seaWidth / 2;
    const y = (height - seaWidth * .6) * (.5 - .36 * cos(phase));
    const bank = .36 * sin(phase) + .07 * cos(phase * 6);
    whale.style.transform = 'translate3d(' + x + 'px,' + y + 'px,0) scaleX(' +
      (index ? -1 : 1) + ') rotate(' + bank + 'rad)';
    const ctx = whale.getContext('2d');
    ctx.clearRect(0, 0, 500, 300);
    for (let i = 0; i < 500; i += 10) {
      const bend = 39 * ((500 - i) / 500) ** 3 * sin(seconds * 2.4 + index + i * .012);
      ctx.drawImage(sprite, i, 0, 10, 210, i, 48 + bend, 10, 210);
    }
    ctx.strokeStyle = '#78add1';
    ctx.lineWidth = 2;
    for (let i = 0; i < 4; i++) {
      const t = (seconds * .37 + i / 4) % 1;
      ctx.beginPath();
      ctx.arc(448 + 22 * sin(i + t * 4), 89 - 80 * t, 3 + 4 * t, 0, PI * 2);
      ctx.stroke();
    }
  }
  function leap() {
    takeoff = seconds;
    nextJump = seconds + 5.4;
  }

  function drawFish() {
    const ctx = pond.getContext('2d');
    const t = seconds - takeoff;
    const u = Math.min(1, t / 1.06);
    const path = time => (pondWidth - 48) * .5 * sin(time * .58 - .85) + pondWidth / 2;
    const x = path(seconds);
    const y = 41 - 119 * u * (1 - u) + 1.5 * sin(seconds * 5);
    ctx.clearRect(0, 0, pondWidth, 57);
    ctx.strokeStyle = line;
    ctx.lineWidth = 1.25;
    ctx.beginPath();
    for (let i = 0; i <= pondWidth; i += 2) {
      ctx.lineTo(i, 42 + 1.5 * sin(i * .081 + seconds * 2) + sin(i * .18 - seconds * 3));
    }
    ctx.stroke();

    // Splash at both the launch and landing points, anchored to the waterline.
    for (const offset of [0, 1.06]) {
      const p = (t - offset) / .66;
      if (p < 0 || p > 1) continue;
      const center = path(takeoff + offset);
      ctx.globalAlpha = 1 - p;
      ctx.fillStyle = '#539ed0';
      ctx.beginPath();
      ctx.ellipse(center, 43, 4 + 30 * p, 2 + p * 3, 0, 0, 2 * PI);
      ctx.stroke();
      for (const i of [-2, -1, 1, 2]) {
        ctx.beginPath();
        ctx.arc(center + i * p * 15, 42 - (i % 2 ? 70 : 42) * p * (1 - p), 1.7, 0, 2 * PI);
        ctx.fill();
      }
      ctx.globalAlpha = 1;
    }

    ctx.save();
    ctx.translate(x, y);
    ctx.scale(cos(seconds * .58 - .85) < 0 ? -1 : 1, 1);
    ctx.rotate(u < 1 ? (2 * u - 1) * .76 : .1 * sin(seconds * 5));
    ctx.fillStyle = '#f49e57';
    const tail = 2 * sin(seconds * 13);
    ctx.beginPath();
    ctx.moveTo(-6, 0);
    ctx.lineTo(-17, -6 + tail);
    ctx.lineTo(-15, tail);
    ctx.lineTo(-17, 6 + tail);
    ctx.fill();
    ctx.fillStyle = '#318ac1';
    ctx.beginPath();
    ctx.ellipse(1, 0, 11, 6.5, 0, 0, 2 * PI);
    ctx.fill();
    ctx.fillStyle = '#97daec';
    ctx.beginPath();
    ctx.moveTo(-8, 2);
    ctx.quadraticCurveTo(3, 9, 11, 1);
    ctx.quadraticCurveTo(3, 4, -8, 2);
    ctx.fill();
    ctx.fillStyle = '#153958';
    ctx.beginPath();
    ctx.arc(6, -1.5, 1.4, 0, 2 * PI);
    ctx.fill();
    ctx.restore();
  }

  function paint() {
    whales.forEach(swim);
    if (inView && !reduced.matches) {
      if (seconds >= nextJump) leap();
      drawFish();
    }
  }

  function tick(now) {
    frame = requestAnimationFrame(tick);
    if (now - last < 40) return;
    seconds += Math.min(.08, (now - last) / 1000);
    last = now;
    paint();
  }

  function resume() {
    cancelAnimationFrame(frame);
    if (reduced.matches || document.hidden || document.querySelector('dialog[open]') ||
        (!whales.length && !inView)) return;
    last = performance.now();
    frame = requestAnimationFrame(tick);
  }

  function resize() {
    width = document.documentElement.clientWidth;
    height = window.innerHeight;
    gutter = (width - main.offsetWidth) / 2;
    seaWidth = Math.min(232, gutter * .82);
    if (tide.offsetWidth) {
      sprite ||= whaleTexture();
      if (!whales.length) {
        for (let i = 0; i < 2; i++) {
          const whale = document.createElement('canvas');
          whale.width = 500;
          whale.height = 300;
          whales.push(whale);
          tide.append(whale);
        }
      }
      for (const whale of whales) whale.style.width = seaWidth + 'px';
    } else {
      whales.length = 0;
      tide.replaceChildren();
    }
    if (jump) {
      jump.hidden = reduced.matches;
      const scale = Math.min(2, window.devicePixelRatio || 1);
      pondWidth = jump.clientWidth;
      pond.width = pondWidth * scale;
      pond.height = 57 * scale;
      const ctx = pond.getContext('2d');
      ctx.scale(scale, scale);
      line = ctx.createLinearGradient(0, 0, pondWidth, 0);
      line.addColorStop(0, '#66acdc00');
      line.addColorStop(.15, '#66acdc99');
      line.addColorStop(.85, '#66acdc99');
      line.addColorStop(1, '#66acdc00');
    }
    paint();
    resume();
  }

  if (jump) {
    jump.addEventListener('click', leap);
    new IntersectionObserver(([entry]) => {
      inView = entry.isIntersecting;
      resume();
    }).observe(jump);
  }
  document.addEventListener('click', event => {
    if (reduced.matches || event.detail === 0 ||
        event.target.closest('a,button,input,label,summary,dialog,pre')) return;
    const ripple = document.createElement('div');
    ripple.className = 'ripple';
    ripple.style.left = event.clientX + 'px';
    ripple.style.top = event.clientY + 'px';
    document.body.append(ripple);
    setTimeout(() => ripple.remove(), 1200);
  });
  document.addEventListener('visibilitychange', resume);
  const observer = new MutationObserver(resume);
  for (const modal of document.querySelectorAll('dialog')) observer.observe(modal, {attributeFilter:['open']});
  reduced.addEventListener('change', resize);
  window.addEventListener('resize', resize);
  resize();
})();
