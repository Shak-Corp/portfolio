// =====================================================
// SHASHANK DAKSH — MAIN INIT
// =====================================================

document.addEventListener('DOMContentLoaded', () => {

  // Galaxy particle effect on skills section
  const skillsSection = document.getElementById('skills');
  if (skillsSection) {
    const canvas = document.createElement('canvas');
    canvas.style.cssText = 'position:absolute;inset:0;width:100%;height:100%;pointer-events:none;z-index:0;opacity:0.35';
    skillsSection.style.position = 'relative';
    skillsSection.prepend(canvas);

    const ctx = canvas.getContext('2d');
    let w, h;
    let particles = [];

    function resizeGalaxy() {
      w = canvas.width  = skillsSection.offsetWidth;
      h = canvas.height = skillsSection.offsetHeight;
    }
    new ResizeObserver(resizeGalaxy).observe(skillsSection);
    resizeGalaxy();

    for (let i = 0; i < 120; i++) {
      particles.push({
        x: Math.random() * 2000,
        y: Math.random() * 2000,
        r: Math.random() * 1.5 + 0.2,
        vx: (Math.random() - 0.5) * 0.3,
        vy: (Math.random() - 0.5) * 0.3,
        color: ['0,245,255','123,47,255','255,107,53'][Math.floor(Math.random()*3)],
        opacity: Math.random() * 0.6 + 0.2
      });
    }

    function drawGalaxy() {
      ctx.clearRect(0, 0, w, h);
      particles.forEach(p => {
        p.x += p.vx; p.y += p.vy;
        if (p.x < 0) p.x = w; if (p.x > w) p.x = 0;
        if (p.y < 0) p.y = h; if (p.y > h) p.y = 0;
        ctx.beginPath();
        ctx.arc(p.x % w, p.y % h, p.r, 0, Math.PI*2);
        ctx.fillStyle = `rgba(${p.color},${p.opacity})`;
        ctx.fill();
      });
      requestAnimationFrame(drawGalaxy);
    }
    drawGalaxy();
  }

  // Magnetic button effect
  document.querySelectorAll('.cta-btn').forEach(btn => {
    btn.addEventListener('mousemove', e => {
      const r   = btn.getBoundingClientRect();
      const mx  = e.clientX - r.left - r.width / 2;
      const my  = e.clientY - r.top  - r.height / 2;
      btn.style.transform = `translate(${mx * 0.15}px, ${my * 0.15}px)`;
    });
    btn.addEventListener('mouseleave', () => {
      btn.style.transform = '';
    });
  });

  // Skill card tilt effect
  document.addEventListener('mousemove', e => {
    document.querySelectorAll('.skill-card').forEach(card => {
      const r  = card.getBoundingClientRect();
      const cx = r.left + r.width  / 2;
      const cy = r.top  + r.height / 2;
      const dx = (e.clientX - cx) / (r.width  / 2);
      const dy = (e.clientY - cy) / (r.height / 2);
      const dist = Math.sqrt(dx*dx + dy*dy);
      if (dist < 2) {
        card.style.transform = `translateY(-8px) scale(1.02) rotateX(${-dy*8}deg) rotateY(${dx*8}deg)`;
      }
    });
  });

  // Gallery images — add lightbox on click
  document.querySelectorAll('.gal-item').forEach(item => {
    item.addEventListener('click', () => {
      const img = item.querySelector('img');
      const cap = item.querySelector('.gal-caption');
      if (!img) return;
      const overlay = document.createElement('div');
      overlay.style.cssText = `
        position:fixed;inset:0;background:rgba(0,0,0,0.92);z-index:8000;
        display:flex;flex-direction:column;align-items:center;justify-content:center;
        cursor:zoom-out;padding:2rem;
      `;
      const bigImg = document.createElement('img');
      bigImg.src = img.src;
      bigImg.style.cssText = 'max-width:90vw;max-height:80vh;object-fit:contain;border-radius:8px;box-shadow:0 0 60px rgba(0,245,255,0.2)';
      const label = document.createElement('p');
      label.textContent = cap ? cap.textContent : '';
      label.style.cssText = 'margin-top:1rem;font-family:var(--font-mono);font-size:0.75rem;color:var(--accent);letter-spacing:3px;';
      overlay.appendChild(bigImg);
      overlay.appendChild(label);
      overlay.addEventListener('click', () => overlay.remove());
      document.body.appendChild(overlay);
    });
  });

  // Footer stars
  const footerStars = document.querySelector('.footer-stars');
  if (footerStars) {
    for (let i = 0; i < 60; i++) {
      const s = document.createElement('span');
      s.style.cssText = `
        position:absolute;
        width:${Math.random()*2+1}px;height:${Math.random()*2+1}px;
        background:white;border-radius:50%;
        top:${Math.random()*100}%;left:${Math.random()*100}%;
        opacity:${Math.random()*0.6+0.1};
        animation:twinkle ${1+Math.random()*3}s ease-in-out ${Math.random()*3}s infinite;
      `;
      footerStars.appendChild(s);
    }
    footerStars.style.cssText = 'position:absolute;inset:0;overflow:hidden;pointer-events:none;';
  }

  // Page enter animation — reveal hero
  const heroContent = document.getElementById('hero-content');
  if (heroContent) {
    heroContent.style.opacity = '0';
    setTimeout(() => {
      heroContent.style.transition = 'opacity 1s ease';
      heroContent.style.opacity = '1';
    }, 4800); // after launch overlay ends
  }
});
