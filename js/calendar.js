/**
 * calendar.js
 * Builds the July 2025 calendar grid dynamically.
 */

function buildCalendar() {
  const DAY_NAMES   = ['Dom', 'Seg', 'Ter', 'Qua', 'Qui', 'Sex', 'Sáb'];
  const START_DAY   = 2;   // July 2025 starts on Tuesday (index 2)
  const TOTAL_DAYS  = 31;

  const EVENT_DAYS  = [18];           // Somos Jovens
  const CELL_DAYS   = [5, 12, 19, 26]; // Saturdays – célula
  const SUNDAYS     = [6, 13, 20, 27]; // Sundays – EBD + Culto

  const grid = document.getElementById('cal-grid');
  if (!grid) return;

  // Day name headers
  DAY_NAMES.forEach(name => {
    const el = document.createElement('div');
    el.className = 'cal-day-name';
    el.textContent = name;
    grid.appendChild(el);
  });

  // Empty offset cells
  for (let i = 0; i < START_DAY; i++) {
    const el = document.createElement('div');
    el.className = 'cal-day empty';
    grid.appendChild(el);
  }

  // Day cells
  for (let d = 1; d <= TOTAL_DAYS; d++) {
    const el = document.createElement('div');
    el.textContent = d;

    if (EVENT_DAYS.includes(d))     el.className = 'cal-day event-day';
    else if (CELL_DAYS.includes(d)) el.className = 'cal-day cell-day';
    else if (SUNDAYS.includes(d))   el.className = 'cal-day sunday';
    else                            el.className = 'cal-day';

    grid.appendChild(el);
  }
}

buildCalendar();
