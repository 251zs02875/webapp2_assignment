'use strict';

// 盤面の状態（9マス分の配列）
let board = ['', '', '', '', '', '', '', '', ''];
let currentPlayer = '○';
let isGameActive = true;

// 勝利パターン（横3列、縦3列、斜め2列）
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

// HTML要素の取得
const statusDisplay = document.getElementById('status');
const cells = document.querySelectorAll('.cell');
const resetButton = document.getElementById('reset-button');

// マスをクリックしたときの処理
function handleCellClick(event) {
  const clickedCell = event.target;
  const clickedIndex = parseInt(clickedCell.getAttribute('data-index'));

  // すでにマークがある、またはゲーム終了時はクリック無効
  if (board[clickedIndex] !== '' || !isGameActive) {
    return;
  }

  // 盤面配列と画面を更新
  board[clickedIndex] = currentPlayer;
  clickedCell.innerText = currentPlayer;

  // 勝敗・引き分け判定
  checkResult();
}

// 勝敗・引き分け判定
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

  // 引き分け判定
  if (!board.includes('')) {
    statusDisplay.innerText = '引き分けです！ 🤝';
    isGameActive = false;
    return;
  }

  // プレイヤー交代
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

// 各マスとボタンにクリックイベントを設定
cells.forEach(cell => {
  cell.addEventListener('click', handleCellClick);
});
resetButton.addEventListener('click', resetGame);