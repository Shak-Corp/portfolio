// =====================================================
// SHASHANK DAKSH — EDIT SYSTEM
// =====================================================

let editMode = false;

const editToggle    = document.getElementById('editToggle');
const editModal     = document.getElementById('edit-modal');
const modalClose    = document.getElementById('modal-close');
const modalCancel   = document.getElementById('modal-cancel');
const modalSave     = document.getElementById('modal-save');
const modalTitle    = document.getElementById('modal-title');
const modalBody     = document.getElementById('modal-body');
const editSkillsPanel   = document.getElementById('edit-skills-panel');
const editProjectsPanel = document.getElementById('edit-projects-panel');

let currentEditCallback = null;

// ─── Toggle Edit Mode ───
editToggle.addEventListener('click', () => {
  editMode = !editMode;
  document.body.classList.toggle('edit-mode', editMode);
  editToggle.classList.toggle('active', editMode);
  editToggle.querySelector('.edit-label').textContent = editMode ? 'Editing' : 'Edit';

  if (editMode) {
    editSkillsPanel.classList.remove('hidden');
    editProjectsPanel.classList.remove('hidden');
    renderSkillsEditor();
    renderProjectsEditor();
    makeEditable();
  } else {
    editSkillsPanel.classList.add('hidden');
    editProjectsPanel.classList.add('hidden');
    removeEditable();
  }
});

// ─── Make text fields editable inline ───
function makeEditable() {
  document.querySelectorAll('.editable').forEach(el => {
    el.setAttribute('contenteditable', 'true');
    el.addEventListener('blur', saveInlineEdit);
  });

  // Stat cards
  document.querySelectorAll('.editable-card').forEach(card => {
    card.addEventListener('click', openStatEditor);
  });
}

function removeEditable() {
  document.querySelectorAll('.editable').forEach(el => {
    el.removeAttribute('contenteditable');
    el.removeEventListener('blur', saveInlineEdit);
  });
  document.querySelectorAll('.editable-card').forEach(card => {
    card.removeEventListener('click', openStatEditor);
  });
}

function saveInlineEdit(e) {
  const key = e.target.dataset.key;
  if (key) localStorage.setItem('sd_text_' + key, e.target.textContent);
}

// Restore saved texts
function restoreSavedTexts() {
  document.querySelectorAll('.editable[data-key]').forEach(el => {
    const val = localStorage.getItem('sd_text_' + el.dataset.key);
    if (val) el.textContent = val;
  });
}
document.addEventListener('DOMContentLoaded', restoreSavedTexts);

// ─── Modal helpers ───
function openModal(title, bodyHTML, onSave) {
  modalTitle.textContent = title;
  modalBody.innerHTML = bodyHTML;
  currentEditCallback = onSave;
  editModal.classList.remove('hidden');
}
function closeModal() {
  editModal.classList.add('hidden');
  currentEditCallback = null;
}
modalClose.addEventListener('click', closeModal);
modalCancel.addEventListener('click', closeModal);
modalSave.addEventListener('click', () => {
  if (currentEditCallback) currentEditCallback();
  closeModal();
});
editModal.addEventListener('click', e => {
  if (e.target === editModal) closeModal();
});

// ─── Stat card editor ───
function openStatEditor(e) {
  if (!editMode) return;
  const card = e.currentTarget;
  const key  = card.dataset.key;
  const numEl   = card.querySelector('.stat-num');
  const labelEl = card.querySelector('.stat-label');
  const html = `
    <label style="color:var(--text-dim);font-family:var(--font-mono);font-size:0.8rem;display:block;margin-bottom:0.3rem">Number</label>
    <input id="me-num" value="${numEl.textContent}" />
    <label style="color:var(--text-dim);font-family:var(--font-mono);font-size:0.8rem;display:block;margin-bottom:0.3rem">Label</label>
    <input id="me-label" value="${labelEl.textContent}" />
  `;
  openModal('Edit Stat', html, () => {
    numEl.textContent   = document.getElementById('me-num').value;
    labelEl.textContent = document.getElementById('me-label').value;
    localStorage.setItem('sd_stat_' + key + '_num',   numEl.textContent);
    localStorage.setItem('sd_stat_' + key + '_label', labelEl.textContent);
  });
}
function restoreStats() {
  ['stat1','stat2','stat3','stat4'].forEach(key => {
    const card = document.querySelector(`.editable-card[data-key="${key}"]`);
    if (!card) return;
    const n = localStorage.getItem('sd_stat_' + key + '_num');
    const l = localStorage.getItem('sd_stat_' + key + '_label');
    if (n) card.querySelector('.stat-num').textContent   = n;
    if (l) card.querySelector('.stat-label').textContent = l;
  });
}
document.addEventListener('DOMContentLoaded', restoreStats);

// ─── Skills editor ───
function renderSkillsEditor() {
  const list = document.getElementById('skills-edit-list');
  if (!list) return;
  list.innerHTML = '';
  PortfolioData.skills.forEach((skill, i) => {
    const row = document.createElement('div');
    row.className = 'edit-item';
    row.innerHTML = `
      <input type="text"  placeholder="Icon" value="${skill.icon}"  style="width:50px;flex:none" data-field="icon" data-idx="${i}" />
      <input type="text"  placeholder="Name" value="${skill.name}"  data-field="name" data-idx="${i}" />
      <input type="number" placeholder="Level" value="${skill.level}" style="width:60px;flex:none" min="0" max="100" data-field="level" data-idx="${i}" />
      <input type="color" value="${skill.color}" style="width:36px;height:36px;flex:none;border:none;padding:0;cursor:pointer" data-field="color" data-idx="${i}" />
      <button class="delete-item-btn" data-del-skill="${i}">✕</button>
    `;
    list.appendChild(row);
  });
  list.querySelectorAll('input').forEach(inp => {
    inp.addEventListener('input', () => {
      const idx   = parseInt(inp.dataset.idx);
      const field = inp.dataset.field;
      if (field === 'level') PortfolioData.skills[idx][field] = parseInt(inp.value);
      else PortfolioData.skills[idx][field] = inp.value;
      saveData();
      renderSkills();
    });
  });
  list.querySelectorAll('[data-del-skill]').forEach(btn => {
    btn.addEventListener('click', () => {
      const idx = parseInt(btn.dataset.delSkill);
      PortfolioData.skills.splice(idx, 1);
      saveData();
      renderSkills();
      renderSkillsEditor();
    });
  });
}

document.getElementById('add-skill-btn').addEventListener('click', () => {
  PortfolioData.skills.push({ name: 'New Skill', icon: '⭐', level: 70, color: '#00f5ff' });
  saveData();
  renderSkills();
  renderSkillsEditor();
});

// ─── Projects editor ───
function renderProjectsEditor() {
  const list = document.getElementById('projects-edit-list');
  if (!list) return;
  list.innerHTML = '';
  PortfolioData.projects.forEach((proj, i) => {
    const row = document.createElement('div');
    row.className = 'edit-item';
    row.style.flexDirection = 'column';
    row.style.alignItems = 'stretch';
    row.innerHTML = `
      <div style="display:flex;gap:0.5rem;align-items:center">
        <input type="text" placeholder="Title" value="${proj.title}" data-pfield="title" data-pidx="${i}" style="flex:2" />
        <input type="text" placeholder="Tag e.g. // WEB" value="${proj.tag}" data-pfield="tag" data-pidx="${i}" style="flex:1" />
        <button class="delete-item-btn" data-del-proj="${i}">✕</button>
      </div>
      <textarea placeholder="Description" data-pfield="desc" data-pidx="${i}" rows="2" style="width:100%;margin-top:0.5rem;background:transparent;border:none;border-bottom:1px solid var(--border);color:var(--text);font-family:var(--font-body);outline:none;resize:vertical">${proj.desc}</textarea>
      <input type="text" placeholder="Stack (comma separated)" value="${proj.stack.join(', ')}" data-pfield="stack" data-pidx="${i}" style="margin-top:0.5rem" />
      <input type="text" placeholder="GitHub URL" value="${proj.github || ''}" data-pfield="github" data-pidx="${i}" style="margin-top:0.3rem" />
      <input type="text" placeholder="Live URL (optional)" value="${proj.live || ''}" data-pfield="live" data-pidx="${i}" style="margin-top:0.3rem" />
    `;
    list.appendChild(row);
  });
  list.querySelectorAll('input[data-pfield],textarea[data-pfield]').forEach(inp => {
    inp.addEventListener('input', () => {
      const idx   = parseInt(inp.dataset.pidx);
      const field = inp.dataset.pfield;
      if (field === 'stack') PortfolioData.projects[idx].stack = inp.value.split(',').map(s => s.trim());
      else PortfolioData.projects[idx][field] = inp.value;
      saveData();
      renderProjects();
    });
  });
  list.querySelectorAll('[data-del-proj]').forEach(btn => {
    btn.addEventListener('click', () => {
      const idx = parseInt(btn.dataset.delProj);
      PortfolioData.projects.splice(idx, 1);
      saveData();
      renderProjects();
      renderProjectsEditor();
    });
  });
}

document.getElementById('add-project-btn').addEventListener('click', () => {
  PortfolioData.projects.push({
    id: 'p' + Date.now(),
    title: 'New Project',
    tag: '// NEW',
    desc: 'Project description goes here.',
    stack: ['Tech'],
    github: 'https://github.com/willgags',
    live: null
  });
  saveData();
  renderProjects();
  renderProjectsEditor();
});
