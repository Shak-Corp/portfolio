// =====================================================
// SHASHANK DAKSH — HERO STARFIELD
// =====================================================

(function() {
  const canvas = document.getElementById('star-canvas');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  let w, h;
  let stars = [];
  let mouse = { x: 0, y: 0 };

  function resize() {
    w = canvas.width  = canvas.offsetWidth;
    h = canvas.height = canvas.offsetHeight;
    buildStars();
  }

  function buildStars() {
    stars = [];
    const count = Math.floor((w * h) / 3000);
    for (let i = 0; i < count; i++) {
      stars.push({
        x: Math.random() * w,
        y: Math.random() * h,
        r: Math.random() * 2.2 + 0.3,
        baseOpacity: Math.random() * 0.7 + 0.2,
        opacity: 0,
        phase: Math.random() * Math.PI * 2,
        twinkle: 0.008 + Math.random() * 0.015,
        color: pickColor(),
        vx: (Math.random() - 0.5) * 0.08,
        vy: (Math.random() - 0.5) * 0.08,
      });
    }
  }

  function pickColor() {
    const colors = ['200,220,255','255,200,200','200,255,220','255,230,150','180,200,255'];
    return colors[Math.floor(Math.random() * colors.length)];
  }

  let shooters = [];
  let lastShoot = 0;

  function spawnShooter() {
    shooters.push({
      x: Math.random() * w * 0.6,
      y: Math.random() * h * 0.4,
      vx: 5 + Math.random() * 5,
      vy: 1.5 + Math.random() * 2,
      trail: [],
      maxTrail: 30,
      opacity: 1,
      done: false
    });
  }

  let raf;
  function draw(t) {
    ctx.clearRect(0, 0, w, h);

    // Mouse parallax offset
    const ox = (mouse.x / w - 0.5) * 20;
    const oy = (mouse.y / h - 0.5) * 20;

    stars.forEach(s => {
      s.phase += s.twinkle;
      s.opacity = s.baseOpacity * (0.6 + 0.4 * Math.sin(s.phase));
      s.x += s.vx; s.y += s.vy;
      if (s.x < 0) s.x = w; if (s.x > w) s.x = 0;
      if (s.y < 0) s.y = h; if (s.y > h) s.y = 0;
      const px = s.x + ox * (s.r / 2.5);
      const py = s.y + oy * (s.r / 2.5);
      ctx.beginPath();
      ctx.arc(px, py, s.r, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(${s.color},${s.opacity.toFixed(2)})`;
      ctx.fill();
    });

    // Shooting stars
    if (t - lastShoot > 2800) {
      spawnShooter();
      lastShoot = t;
    }
    shooters.forEach(sh => {
      if (sh.done) return;
      sh.trail.push({ x: sh.x, y: sh.y });
      if (sh.trail.length > sh.maxTrail) sh.trail.shift();
      sh.x += sh.vx; sh.y += sh.vy;
      if (sh.x > w || sh.y > h) { sh.done = true; return; }
      for (let i = 1; i < sh.trail.length; i++) {
        const prog = i / sh.trail.length;
        ctx.beginPath();
        ctx.moveTo(sh.trail[i-1].x, sh.trail[i-1].y);
        ctx.lineTo(sh.trail[i].x, sh.trail[i].y);
        ctx.strokeStyle = `rgba(0,245,255,${prog * 0.8})`;
        ctx.lineWidth = prog * 2;
        ctx.stroke();
      }
    });
    shooters = shooters.filter(s => !s.done);
    raf = requestAnimationFrame(draw);
  }

  const ro = new ResizeObserver(resize);
  ro.observe(canvas.parentElement || document.body);
  resize();

  window.addEventListener('mousemove', e => {
    mouse.x = e.clientX;
    mouse.y = e.clientY;
  });

  raf = requestAnimationFrame(draw);
})();
