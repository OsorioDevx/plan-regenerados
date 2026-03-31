/**
 * main.js
 * App entrypoint — initializes global UI (month badge, etc.)
 * Specific modules: calendar.js · todos.js · leaders.js
 */

const MONTHS = [
  'Janeiro', 'Fevereiro', 'Março', 'Abril',
  'Maio', 'Junho', 'Julho', 'Agosto',
  'Setembro', 'Outubro', 'Novembro', 'Dezembro',
];

function initMonthBadge() {
  const el = document.getElementById('current-month');
  if (!el) return;
  const now = new Date();
  el.textContent = `${MONTHS[now.getMonth()]} ${now.getFullYear()}`;
}

document.addEventListener('DOMContentLoaded', () => {
  initMonthBadge();
});
