'use strict';

// 盤面の状態
let board = ['', '', '', '', '', '', '', '', ''];
let currentPlayer = '○';
let isGameActive = true;

// 勝利パターンの定義（横・縦・斜め）
const winPatterns = [
  [0, 1, 2],
  [3, 4, 5],
  [6, 7, 8],
  [0, 3, 6],
  [1, 4, 7],
  [2, 5, 8],
  [0, 4, 8],
  [2, 4, 6]
];

// 要素の取得
const statusDisplay = document.getElementById('status');
const cells = document.querySelectorAll('.cell');
const resetButton = document.getElementById('reset-button');

// セルクリック時の処理
function handleCellClick(event) {
  const clickedCell = event.target;
  const clickedIndex = parseInt(clickedCell.getAttribute('data-index'));

  if (board[clickedIndex] !== '' || !isGameActive) {
    return;
  }

  board[clickedIndex] = currentPlayer;
  clickedCell.innerText = currentPlayer;

  checkResult();
}

// 勝敗判定
function checkResult() {
  let roundWon = false;

  for (let i = 0; i < winPatterns.length; i++) {
    const [a, b, c] = winPatterns[i];
    if (board[a] && board[a] === board[b] && board[a] === board[c]) {
      roundWon = true;
      break;
    }
  }

  if (roundWon) {
    statusDisplay.innerText = `${currentPlayer} の勝ちです！ 🎉`;
    isGameActive = false;
    return;
  }

  if (!board.includes('')) {
    statusDisplay.innerText = '引き分けです！ 🤝';
    isGameActive = false;
    return;
  }

  currentPlayer = currentPlayer === '○' ? '×' : '○';
  statusDisplay.innerText = `${currentPlayer} のターンです`;
}

// リセット処理
function resetGame() {
  board = ['', '', '', '', '', '', '', '', ''];
  currentPlayer = '○';
  isGameActive = true;
  statusDisplay.innerText = '○ のターンです';
  cells.forEach(cell => {
    cell.innerText = '';
  });
}

// イベントリスナの登録
cells.forEach(cell => {
  cell.addEventListener('click', handleCellClick);
});
resetButton.addEventListener('click', resetGame);