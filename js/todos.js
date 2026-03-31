/**
 * todos.js
 * Renders the interactive to-do / pendências list with progress bar.
 */

const TODOS = [
  { text: 'Gusthavo solicitar orçamento da camisa em Manicoré', done: false },
  { text: 'Verificar preço e repassar para o pessoal',           done: false },
  { text: 'Definir data e local da célula do Mateus',            done: false },
  { text: 'Definir local e data da célula da Lilian',            done: false },
  { text: 'Definir tema da missão com jovens',                   done: false },
  { text: 'Organizar arrecadação para o Somos Jovens (18/07)',   done: false },
  { text: 'Confirmar participação de todos no Oikós',            done: false },
  { text: 'Confirmar data do 1º culto p/ apresentação',          done: false },
];

function renderTodos() {
  const list = document.getElementById('todo-list');
  if (!list) return;

  list.innerHTML = '';

  TODOS.forEach((todo, index) => {
    const item = document.createElement('div');
    item.className = 'todo-item' + (todo.done ? ' done' : '');

    item.innerHTML = `
      <div class="check-box">
        <svg class="check-icon" viewBox="0 0 10 7">
          <path d="M1 3.5L3.5 6L9 1"/>
        </svg>
      </div>
      <span class="todo-text">${todo.text}</span>
    `;

    item.addEventListener('click', () => {
      TODOS[index].done = !TODOS[index].done;
      renderTodos();
    });

    list.appendChild(item);
  });

  updateProgress();
}

function updateProgress() {
  const done  = TODOS.filter(t => t.done).length;
  const total = TODOS.length;
  const pct   = total > 0 ? Math.round((done / total) * 100) : 0;

  const progressText = document.getElementById('progress-text');
  const progressFill = document.getElementById('progress-fill');

  if (progressText) progressText.textContent = `${done} / ${total}`;
  if (progressFill)  progressFill.style.width = pct + '%';
}

renderTodos();
