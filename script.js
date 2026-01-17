const board = document.getElementById('game-board');
const scoreDisplay = document.getElementById('score');

const width = 10;
let pacmanPosition = 22;
let score = 0;
const totalCells = width * width;
const cells = [];

// Cria o tabuleiro
for (let i = 0; i < totalCells; i++) {
  const cell = document.createElement('div');
  cell.classList.add('cell');
  board.appendChild(cell);
  cells.push(cell);

  // Adiciona comida
  if (i !== pacmanPosition) {
    const food = document.createElement('div');
    food.classList.add('food');
    cell.appendChild(food);
  }
}

function drawPacman() {
  cells.forEach(cell => cell.classList.remove('pacman'));
  cells[pacmanPosition].classList.add('pacman');
}
drawPacman();

function movePacman(e) {
  cells[pacmanPosition].classList.remove('pacman');

  switch (e.key) {
    case 'ArrowUp':
      if (pacmanPosition - width >= 0)
        pacmanPosition -= width;
      break;
    case 'ArrowDown':
      if (pacmanPosition + width < totalCells)
        pacmanPosition += width;
      break;
    case 'ArrowLeft':
      if (pacmanPosition % width !== 0)
        pacmanPosition -= 1;
      break;
    case 'ArrowRight':
      if (pacmanPosition % width !== width - 1)
        pacmanPosition += 1;
      break;
  }

  const food = cells[pacmanPosition].querySelector('.food');
  if (food) {
    food.remove();
    score += 10;
    scoreDisplay.textContent = score;
  }

  drawPacman();
}

document.addEventListener('keydown', movePacman);
