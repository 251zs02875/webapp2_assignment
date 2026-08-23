'use strict';

// 盤面とゲームの状態
let board = ['', '', '', '', '', '', '', '', ''];
let currentPlayer = '○';
let playerMark = '○';
let cpuMark = '×';
let isGameActive = false;     // ゲーム開始ボタンを押すまで false
let isCpuThinking = false;   // CPUのターン中にプレイヤーのクリックを防止するフラグ

// 勝利パターンの定義（8通り）
const winPatterns = [
  [0, 1, 2], [3, 4, 5], [6, 7, 8], // 横
  [0, 3, 6], [1, 4, 7], [2, 5, 8], // 縦
  [0, 4, 8], [2, 4, 6]             // 斜め
];

// HTML要素の取得
const statusDisplay = document.getElementById('status');
const cells = document.querySelectorAll('.cell');
const startButton = document.getElementById('start-button');

// メッセージ表示を更新
function updateStatusMessage() {
  if (currentPlayer === playerMark) {
    statusDisplay.innerText = `あなたのターンです（${playerMark}）`;
  } else {
    statusDisplay.innerText = `CPUが考え中...（${cpuMark}）`;
  }
}

// 「ゲームを始める」ボタンが押されたときの処理
function startGame() {
  // 盤面配列と画面表示を初期化
  board = ['', '', '', '', '', '', '', '', ''];
  cells.forEach(cell => {
    cell.innerText = '';
  });

  isGameActive = true;
  isCpuThinking = false;
  currentPlayer = '○'; // 先攻は必ず ○

  // ラジオボタンの選択値を取得
  const selectedTurn = document.querySelector('input[name="player-turn"]:checked').value;

  if (selectedTurn === 'first') {
    // プレイヤーが先攻
    playerMark = '○';
    cpuMark = '×';
    updateStatusMessage();
  } else {
    // CPUが先攻
    playerMark = '×';
    cpuMark = '○';
    updateStatusMessage();

    // CPUの初手（ランダムに1手）
    isCpuThinking = true;
    setTimeout(cpuTurn, 600);
  }
}

// プレイヤーがマスをクリックしたときの処理
function handleCellClick(event) {
  const clickedCell = event.target;
  const clickedIndex = parseInt(clickedCell.getAttribute('data-index'));

  // ゲーム未開始・空いていないマス・CPU思考中・プレイヤーの手番でない場合は無効
  if (!isGameActive || board[clickedIndex] !== '' || isCpuThinking || currentPlayer !== playerMark) {
    return;
  }

  // プレイヤーのマークを配置
  makeMove(clickedIndex, playerMark);

  // 勝敗が未確定ならCPUの手番へ交代
  if (isGameActive) {
    currentPlayer = cpuMark;
    updateStatusMessage();
    isCpuThinking = true;
    setTimeout(cpuTurn, 600);
  }
}

// CPUの手番処理（空いているマスの中からランダムに選択）
function cpuTurn() {
  if (!isGameActive) return;

  // 空いているマスの番号をすべて取得
  const emptyIndices = [];
  for (let i = 0; i < board.length; i++) {
    if (board[i] === '') {
      emptyIndices.push(i);
    }
  }

  // 空きマスがない場合は終了
  if (emptyIndices.length === 0) return;

  // 空きマスからランダムに1マス選ぶ
  const randomIndex = Math.floor(Math.random() * emptyIndices.length);
  const selectedIndex = emptyIndices[randomIndex];

  // CPUのマークを配置
  makeMove(selectedIndex, cpuMark);
  isCpuThinking = false;

  // 勝敗が未確定ならプレイヤーの手番へ交代
  if (isGameActive) {
    currentPlayer = playerMark;
    updateStatusMessage();
  }
}

// 指定したマスにマークを書き込んで勝敗判定
function makeMove(index, mark) {
  board[index] = mark;
  cells[index].innerText = mark;
  checkResult(mark);
}

// 勝敗・引き分け判定
function checkResult(lastMark) {
  // 勝利条件のチェック
  let roundWon = winPatterns.some(pattern => {
    const [a, b, c] = pattern;
    return board[a] && board[a] === board[b] && board[a] === board[c];
  });

  if (roundWon) {
    if (lastMark === playerMark) {
      statusDisplay.innerText = 'あなたの勝ちです！ 🎉';
    } else {
      statusDisplay.innerText = 'CPUの勝ちです！ 🤖';
    }
    isGameActive = false;
    return;
  }

  // 全マス埋まり（引き分け）のチェック
  if (!board.includes('')) {
    statusDisplay.innerText = '引き分けです！ 🤝';
    isGameActive = false;
    return;
  }
}

// イベントリスナの登録
cells.forEach(cell => {
  cell.addEventListener('click', handleCellClick);
});
startButton.addEventListener('click', startGame);