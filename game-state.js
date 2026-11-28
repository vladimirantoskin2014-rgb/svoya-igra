// game-state.js
const STORAGE_KEY = 'jeopardyTeams';

// Стандартные команды, если в localStorage пусто
const DEFAULT_TEAMS = [
  { id: 1, name: 'Команда 1', score: 0 },
  { id: 2, name: 'Команда 2', score: 0 }
];

// Загрузить команды из localStorage
function loadTeams() {
  const stored = localStorage.getItem(STORAGE_KEY);
  if (stored) {
    try {
      return JSON.parse(stored);
    } catch (e) {
      return [...DEFAULT_TEAMS];
    }
  }
  return [...DEFAULT_TEAMS];
}

// Сохранить команды в localStorage
function saveTeams(teams) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(teams));
}

// Изменить очки конкретной команды (положительное или отрицательное число)
function updateTeamScore(teamId, delta) {
  const teams = loadTeams();
  const team = teams.find(t => t.id == teamId);
  if (team) {
    team.score += delta;
    saveTeams(teams);
  }
  return teams;
}