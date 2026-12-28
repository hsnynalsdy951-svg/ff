let board = Array(9).fill(null);
let startingPlayer = "X"; 
let currentPlayer = "X"; 
let tossDone = false;
let gameOver = false;

let scores = {
  X: 0,
  O: 0,
};

const WIN_LINES = [
  [0, 1, 2],
  [3, 4, 5],
  [6, 7, 8],
  [0, 3, 6],
  [1, 4, 7],
  [2, 5, 8],
  [0, 4, 8],
  [2, 4, 6],
];

const p1El = document.getElementById("p1");
const p2El = document.getElementById("p2");
const dEl = document.getElementById("d");
const htEl = document.getElementById("ht");
const tossBtn = document.getElementById("b1");
const staEl = document.getElementById("sta");
const cells = Array.from(document.querySelectorAll(".cell"));
const resetBtn = document.getElementById("reset");

function playerName(mark) {
  return mark === "X" ? "اللاعب الأول (X)" : "اللاعب الثاني (O)";
}

function updateScoresUI() {
  p1El.textContent = scores.X;
  p2El.textContent = scores.O;
}

function clearBoardUI() {
  board = Array(9).fill(null);
  gameOver = false;
  cells.forEach((cell) => {
    cell.textContent = "-";
    cell.disabled = !tossDone;
    cell.style.outline = "";
    cell.style.background = "";
    cell.style.color = "";
  });
}

function setTurnUI() {
  if (!tossDone) {
    dEl.textContent = "في انتظار القرعة";
    staEl.textContent = "الدور على: -";
    return;
  }
  dEl.textContent = playerName(currentPlayer);
  staEl.textContent = `الدور على: ${currentPlayer}`;
}

function checkWinner() {
  for (const line of WIN_LINES) {
    const [a, b, c] = line;
    if (board[a] && board[a] === board[b] && board[a] === board[c]) {
      return { winner: board[a], line };
    }
  }
  if (board.every((val) => val !== null)) {
    return { winner: "DRAW", line: [] };
  }
  return null;
}

function highlightWin(line) {
  line.forEach((idx) => {
    cells[idx].style.background = "rgb(25, 135, 84)";
    cells[idx].style.color = "white";
  });
}

function doToss() {
  startingPlayer = Math.random() < 0.5 ? "X" : "O";
  currentPlayer = startingPlayer;
  tossDone = true;

  clearBoardUI();
  htEl.textContent = `نتيجة القرعة: يبدأ ${playerName(startingPlayer)}`;
  setTurnUI();
}

function handleCellClick(e) {
  const cell = e.currentTarget;
  const index = Number(cell.dataset.index);

  if (!tossDone || gameOver || board[index] !== null) return;

  board[index] = currentPlayer;
  cell.textContent = currentPlayer;
  cell.style.color = currentPlayer === "X" ? "#4dd2ff" : "#ff6b6b";
  cell.disabled = true;

  const result = checkWinner();
  if (result) {
    gameOver = true;
    cells.forEach((c) => (c.disabled = true));

    if (result.winner === "DRAW") {
      htEl.textContent = "تعادل! لا يوجد فائز في هذه الجولة.";
      staEl.textContent = "النتيجة: تعادل";
    } else {
      scores[result.winner] += 1;
      updateScoresUI();
      highlightWin(result.line);
      htEl.textContent = `مبروك! فاز ${playerName(result.winner)}`;
      staEl.textContent = `الفائز: ${result.winner}`;
    }
    return;
  }

  currentPlayer = currentPlayer === "X" ? "O" : "X";
  setTurnUI();
}

function resetRound() {
  scores.X = 0;
  scores.O = 0;
  updateScoresUI();

  tossDone = false;
  gameOver = false;
  clearBoardUI();
  htEl.textContent = 'اضغط "قرعة جديدة" لبدء الجولة';
  setTurnUI();
}

tossBtn.addEventListener("click", doToss);
resetBtn.addEventListener("click", resetRound);
cells.forEach((cell) => cell.addEventListener("click", handleCellClick));


updateScoresUI();
resetRound();