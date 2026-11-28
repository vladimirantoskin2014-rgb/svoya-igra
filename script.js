// script.js
(function() {
  const container = document.getElementById('teams-container');
  const addBtn = document.getElementById('add-team-btn');

  // Рендерим команды из localStorage
  function renderTeams(teams) {
    const existingCards = container.querySelectorAll('.team-card');
    existingCards.forEach(card => card.remove());

    teams.forEach(team => {
      const card = document.createElement('div');
      card.className = 'team-card';
      card.id = 'team' + team.id;
      card.innerHTML = `
    <div class="team-main">
        <input type="text" class="team-name"
            value="${team.name}"
            placeholder="Название"
            data-id="${team.id}">

        <span class="score-label">
            : <span class="team-score">${team.score}</span>
        </span>
    </div>

    <div class="score-adjust-controls">
        <input
            type="number"
            class="score-adjust-input"
            value="100"
            min="1"
            step="50"
            placeholder="Очки">

        <button type="button"
            class="score-adjust-btn add"
            data-team-id="${team.id}"
            data-action="add">
            + Начислить
        </button>

        <button type="button"
            class="score-adjust-btn subtract"
            data-team-id="${team.id}"
            data-action="subtract">
            − Снять
        </button>
    </div>
`;

if (addBtn && addBtn.parentNode === container) {
    container.insertBefore(card, addBtn);
} else {
    container.appendChild(card);
}
    });

    if (teams.length >= 3) {
      if (addBtn) addBtn.remove();
    }

    document.querySelectorAll('.team-name').forEach(input => {
      input.addEventListener('input', function() {
        const teamId = parseInt(this.dataset.id);
        const teams = loadTeams();
        const team = teams.find(t => t.id === teamId);
        if (team) {
          team.name = this.value;
          saveTeams(teams);
        }
      });
    });
    // Ручное начисление и снятие очков
document.querySelectorAll('.score-adjust-btn').forEach(button => {
    button.addEventListener('click', function() {
        const teamId = Number(this.dataset.teamId);
        const card = this.closest('.team-card');
        const input = card.querySelector('.score-adjust-input');

        const amount = Number.parseInt(input.value, 10);

        if (!Number.isFinite(amount) || amount <= 0) {
            alert('Введите количество очков больше нуля!');
            return;
        }

        const delta = this.dataset.action === 'add'
            ? amount
            : -amount;

        const updatedTeams = updateTeamScore(teamId, delta);

        renderTeams(updatedTeams);
    });
});

    // После рендера команд отмечаем сыгранные ячейки
    markPlayedCells();
  }

  // Отмечаем ячейки, которые уже были сыграны
  function markPlayedCells() {
    // Объявляем played внутри функции, чтобы не было глобальной утечки
    const played = JSON.parse(localStorage.getItem('playedQuestions') || '[]');
    document.querySelectorAll('.cell[data-points]').forEach(cell => {
      const points = cell.dataset.points;
      if (played.includes('voice-' + points)) {
        cell.classList.add('played');
      }
    });
  }

  // Добавление третьей команды
  function addTeam() {
    let teams = loadTeams();
    if (teams.length >= 3) return;
    const newId = teams.length ? Math.max(...teams.map(t => t.id)) + 1 : 1;
    const newTeam = {
      id: newId,
      name: 'Команда ' + newId,
      score: 0
    };
    teams.push(newTeam);
    saveTeams(teams);
    renderTeams(teams);
  }

  // Инициализация
  let teams = loadTeams();
  if (teams.length < 2) {
    teams = [
      { id: 1, name: 'Команда 1', score: 0 },
      { id: 2, name: 'Команда 2', score: 0 }
    ];
    saveTeams(teams);
  }
  renderTeams(teams);   // здесь вызовется и markPlayedCells

  if (addBtn) {
    addBtn.addEventListener('click', addTeam);
  }

  // Обновление при изменении данных в другой вкладке
  window.addEventListener('storage', (e) => {
    if (e.key === 'jeopardyTeams') {
      const updatedTeams = loadTeams();
      renderTeams(updatedTeams);
    }
  });

  // Кнопка сброса игры (если есть)
  const resetBtn = document.getElementById('resetGameBtn');
  if (resetBtn) {
    resetBtn.addEventListener('click', () => {
      if (confirm('Вы уверены? Все очки команд обнулятся, вопросы станут активными.')) {
        localStorage.removeItem('jeopardyTeams');
        localStorage.removeItem('playedQuestions');
        location.reload();
      }
    });
  }
  function markPlayedCells() {
  const played = JSON.parse(localStorage.getItem('playedQuestions') || '[]');
  document.querySelectorAll('.cell[data-points]').forEach(cell => {
    const points = cell.dataset.points;
    // Поддержка голосовых и школьных вопросов
    if (played.includes(points)) {
      cell.classList.add('played');
    }
  });
}
})();