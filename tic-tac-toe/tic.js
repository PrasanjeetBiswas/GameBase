// tic.js

const boxes = document.querySelectorAll(".box");
const statusText = document.querySelector(".status");
const resetBtn = document.querySelector("#reset");

let currentPlayer = "X"; 
let board = ["", "", "", "", "", "", "", "", ""];
let running = true;

// Winning combinations (indexes in the board array)
const winConditions = [
  [0, 1, 2], // Top row
  [3, 4, 5], // Middle row
  [6, 7, 8], // Bottom row
  [0, 3, 6], // Left column
  [1, 4, 7], // Middle column
  [2, 5, 8], // Right column
  [0, 4, 8], // Diagonal
  [2, 4, 6], // Diagonal
];

initializeGame();

function initializeGame() {
  boxes.forEach((box, index) => {
    box.addEventListener("click", () => boxClicked(index));
  });
  resetBtn.addEventListener("click", resetGame);
  statusText.textContent = `Player ${currentPlayer}'s turn`;
}

function boxClicked(index) {
  if (board[index] !== "" || !running) {
    return;
  }

  board[index] = currentPlayer;
  updateBox(index);
  checkWinner();
}

function updateBox(index) {
  const box = boxes[index];
  if (currentPlayer === "X") {
    box.querySelector(".enterX i").classList.add("active");
  } else {
    box.querySelector(".enterO i").classList.add("active");
  }
}

function changePlayer() {
  currentPlayer = currentPlayer === "X" ? "O" : "X";
  statusText.textContent = `Player ${currentPlayer}'s turn`;
}

function checkWinner() {
  let roundWon = false;

  for (let i = 0; i < winConditions.length; i++) {
    const [a, b, c] = winConditions[i];
    if (board[a] === "" || board[b] === "" || board[c] === "") {
      continue;
    }
    if (board[a] === board[b] && board[b] === board[c]) {
      roundWon = true;
      break;
    }
  }

  if (roundWon) {
    statusText.textContent = `🎉 Player ${currentPlayer} Wins!`;
    running = false;
  } else if (!board.includes("")) {
    statusText.textContent = "It's a Draw!";
    running = false;
  } else {
    changePlayer();
  }
}

function resetGame() {
  currentPlayer = "X";
  board = ["", "", "", "", "", "", "", "", ""];
  running = true;
  statusText.textContent = `Player ${currentPlayer}'s turn`;
  boxes.forEach((box) => {
    box.querySelector(".enterX i").classList.remove("active");
    box.querySelector(".enterO i").classList.remove("active");
  });
}
