// =====================================================
// SHASHANK DAKSH — CONTENT RENDERER
// =====================================================

function renderSkills() {
  const container = document.getElementById('skills-universe');
  if (!container) return;
  container.innerHTML = '';
  PortfolioData.skills.forEach((skill, i) => {
    const card = document.createElement('div');
    card.className = 'skill-card';
    card.style.setProperty('--skill-color', skill.color);
    card.dataset.index = i;
    card.innerHTML = `
      <span class="skill-icon">${skill.icon}</span>
      <span class="skill-name">${skill.name}</span>
      <div class="skill-bar">
        <div class="skill-bar-fill" data-level="${skill.level}" style="background:${skill.color};box-shadow:0 0 8px ${skill.color}"></div>
      </div>
      <span class="skill-level">${skill.level}%</span>
    `;
    container.appendChild(card);
  });
  // Animate bars when in view
  animateSkillBars();
}

function animateSkillBars() {
  document.querySelectorAll('.skill-bar-fill').forEach(bar => {
    const observer = new IntersectionObserver(entries => {
      entries.forEach(e => {
        if (e.isIntersecting) {
          bar.style.width = bar.dataset.level + '%';
          observer.disconnect();
        }
      });
    }, { threshold: 0.3 });
    observer.observe(bar);
  });
}

function renderProjects() {
  const grid = document.getElementById('projects-grid');
  if (!grid) return;
  grid.innerHTML = '';
  PortfolioData.projects.forEach((proj, i) => {
    const card = document.createElement('div');
    card.className = 'project-card';
    card.dataset.index = i;
    const stackTags = proj.stack.map(t => `<span class="stack-tag">${t}</span>`).join('');
    const liveLink = proj.live ? `<a href="${proj.live}" target="_blank" class="project-link">↗ Live</a>` : '';
    const ghLink   = proj.github ? `<a href="${proj.github}" target="_blank" class="project-link">⌥ GitHub</a>` : '';
    card.innerHTML = `
      <div class="project-card-glow"></div>
      <span class="project-tag">${proj.tag}</span>
      <h3 class="project-title">${proj.title}</h3>
      <p class="project-desc">${proj.desc}</p>
      <div class="project-stack">${stackTags}</div>
      <div class="project-links">${ghLink}${liveLink}</div>
    `;
    grid.appendChild(card);
  });
}

function renderAll() {
  renderSkills();
  renderProjects();
}

document.addEventListener('DOMContentLoaded', renderAll);
