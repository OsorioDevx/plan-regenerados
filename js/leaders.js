/**
 * leaders.js
 * Renders the leadership cards dynamically.
 */

const LEADERS = [
  {
    name:     'Gusthavo',
    role:     'Líder de Louvor',
    initials: 'GU',
    bg:       'rgba(155,140,255,0.15)',
    color:    'var(--purple2)',
  },
  {
    name:     'Mateus',
    role:     'Célula Homens',
    initials: 'MT',
    bg:       'rgba(100,181,246,0.15)',
    color:    'var(--blue)',
  },
  {
    name:     'Matheus',
    role:     'Célula Homens',
    initials: 'MH',
    bg:       'rgba(100,181,246,0.15)',
    color:    'var(--blue)',
  },
  {
    name:     'Lilian',
    role:     'Célula Mulheres',
    initials: 'LI',
    bg:       'rgba(240,98,146,0.15)',
    color:    'var(--pink)',
  },
];

function renderLeaders() {
  const grid = document.getElementById('leaders-grid');
  if (!grid) return;

  LEADERS.forEach(leader => {
    const el = document.createElement('div');
    el.className = 'leader-card';
    el.innerHTML = `
      <div class="avatar" style="background:${leader.bg}; color:${leader.color}">
        ${leader.initials}
      </div>
      <div>
        <div class="leader-name">${leader.name}</div>
        <div class="leader-role">${leader.role}</div>
      </div>
    `;
    grid.appendChild(el);
  });
}

renderLeaders();
