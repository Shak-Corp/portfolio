// =====================================================
// SHASHANK DAKSH — LAUNCH SEQUENCE
// =====================================================

(function() {
  const overlay = document.getElementById('launch-overlay');
  const canvas  = document.getElementById('launch-canvas');
  const ctx     = canvas.getContext('2d');
  const barFill = document.getElementById('launch-bar');
  const counter = document.getElementById('launch-count');
  const typeEl  = document.getElementById('launch-type');

  const messages = [
    "Loading Genius...",
    "Deploying Epicness...",
    "Calibrating Stage Presence...",
    "Igniting Creativity...",
    "Hacking the Universe...",
    "Tuning Guitar Strings...",
    "Writing Punchlines...",
    "Compiling Awesomeness...",
    "Initializing Shashank.exe..."
  ];
  const countLabels = ["T-10","T-9","T-8","T-7","T-6","T-5","T-4","T-3","T-2","T-1","LIFTOFF!"];

  let stars = [];
  let w, h;
  let progress = 0;
  let msgIdx   = 0;
  let countIdx = 0;
  let charIdx  = 0;
  let typing   = false;
  let animId;

  function resize() {
    w = canvas.width  = window.innerWidth;
    h = canvas.height = window.innerHeight;
  }
  window.addEventListener('resize', resize);
  resize();

  // Generate stars
  for (let i = 0; i < 300; i++) {
    stars.push({
      x: Math.random() * w,
      y: Math.random() * h,
      r: Math.random() * 2 + 0.3,
      speed: Math.random() * 0.5 + 0.1,
      opacity: Math.random(),
      twinkleSpeed: Math.random() * 0.03 + 0.005
    });
  }

  // Shooting stars
  let shooters = [];
  function spawnShooter() {
    shooters.push({
      x: Math.random() * w * 0.5,
      y: Math.random() * h * 0.5,
      len: 0,
      maxLen: 80 + Math.random() * 120,
      speed: 6 + Math.random() * 4,
      angle: Math.PI / 6,
      opacity: 1,
      done: false
    });
  }
  setInterval(spawnShooter, 1200);

  function drawFrame() {
    ctx.clearRect(0, 0, w, h);

    // Stars
    stars.forEach(s => {
      s.opacity += s.twinkleSpeed * (Math.random() > 0.5 ? 1 : -1);
      s.opacity = Math.max(0.1, Math.min(1, s.opacity));
      s.y += s.speed * 0.2;
      if (s.y > h) s.y = 0;
      ctx.beginPath();
      ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(200,220,255,${s.opacity})`;
      ctx.fill();
    });

    // Shooting stars
    shooters.forEach(sh => {
      if (sh.done) return;
      sh.len += sh.speed;
      if (sh.len >= sh.maxLen) {
        sh.opacity -= 0.05;
        if (sh.opacity <= 0) { sh.done = true; return; }
      }
      const ex = sh.x + Math.cos(sh.angle) * sh.len;
      const ey = sh.y + Math.sin(sh.angle) * sh.len;
      const grad = ctx.createLinearGradient(sh.x, sh.y, ex, ey);
      grad.addColorStop(0, `rgba(255,255,255,0)`);
      grad.addColorStop(1, `rgba(0,245,255,${sh.opacity})`);
      ctx.beginPath();
      ctx.moveTo(sh.x, sh.y);
      ctx.lineTo(ex, ey);
      ctx.strokeStyle = grad;
      ctx.lineWidth = 2;
      ctx.stroke();
    });
    shooters = shooters.filter(s => !s.done);
    animId = requestAnimationFrame(drawFrame);
  }
  drawFrame();

  // Typing effect
  function typeMessage(msg) {
    if (typing) return;
    typing = true;
    typeEl.textContent = '';
    charIdx = 0;
    function tick() {
      if (charIdx < msg.length) {
        typeEl.textContent += msg[charIdx++];
        setTimeout(tick, 40);
      } else {
        typing = false;
      }
    }
    tick();
  }

  // Progress + countdown
  let elapsed = 0;
  const totalDuration = 4000; // 4 seconds
  const startTime = performance.now();

  typeMessage(messages[0]);

  function progressTick(now) {
    elapsed = now - startTime;
    progress = Math.min(100, (elapsed / totalDuration) * 100);
    barFill.style.width = progress + '%';

    // Cycle messages
    const mIdx = Math.floor((progress / 100) * messages.length);
    if (mIdx !== msgIdx && mIdx < messages.length) {
      msgIdx = mIdx;
      typeMessage(messages[msgIdx]);
    }

    // Countdown
    const cIdx = Math.floor((progress / 100) * (countLabels.length - 1));
    if (cIdx !== countIdx) {
      countIdx = cIdx;
      counter.textContent = countLabels[countIdx];
      counter.style.animation = 'none';
      counter.offsetHeight; // reflow
      counter.style.animation = '';
    }

    if (progress < 100) {
      requestAnimationFrame(progressTick);
    } else {
      counter.textContent = 'LIFTOFF! 🚀';
      setTimeout(dismissOverlay, 600);
    }
  }
  requestAnimationFrame(progressTick);

  function dismissOverlay() {
    cancelAnimationFrame(animId);
    overlay.style.transition = 'opacity 0.8s ease, transform 0.8s ease';
    overlay.style.opacity = '0';
    overlay.style.transform = 'scale(1.05)';
    setTimeout(() => {
      overlay.style.display = 'none';
      document.body.style.overflow = '';
    }, 800);
  }

  document.body.style.overflow = 'hidden';
})();
