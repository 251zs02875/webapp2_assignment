'use strict';

// 盤面とゲームの状態
let board = ['', '', '', '', '', '', '', '', ''];
let currentPlayer = '○';
let playerMark = '○';
let cpuMark = '×';
let isGameActive = true;
let isCpuThinking = false;

// 勝利パターンの定義
const winPatterns = [
  [0, 1, 2], [3, 4, 5], [6, 7, 8], // 横
  [0, 3, 6], [1, 4, 7], [2, 5, 8], // 縦
  [0, 4, 8], [2, 4, 6]             // 斜め
];

// HTML要素
const statusDisplay = document.getElementById('status');
const cells = document.querySelectorAll('.cell');
const resetButton = document.getElementById('reset-button');
const turnRadios = document.querySelectorAll('input[name="player-turn"]');

// メッセージ表示を更新
function updateStatusMessage() {
  if (currentPlayer === playerMark) {
    statusDisplay.innerText = `あなたのターンです（${playerMark}）`;
  } else {
    statusDisplay.innerText = `相手（CPU）が考え中...（${cpuMark}）`;
  }
}

// マスクリック時の処理（プレイヤーの手番）
function handleCellClick(event) {
  const clickedCell = event.target;
  const clickedIndex = parseInt(clickedCell.getAttribute('data-index'));

  // 空いていないマス・ゲーム終了時・CPU思考中・プレイヤーの手番でないときは無効
  if (board[clickedIndex] !== '' || !isGameActive || isCpuThinking || currentPlayer !== playerMark) {
    return;
  }

  // プレイヤーの手を反映
  makeMove(clickedIndex, playerMark);

  // 決着がついていなければコンピューターの手番へ
  if (isGameActive) {
    currentPlayer = cpuMark;
    updateStatusMessage();
    isCpuThinking = true;

    // 自然な対戦感のため少し待機してからCPUが打つ
    setTimeout(computerMove, 600);
  }
}

// 指定したマスにマークを置く
function makeMove(index, mark) {
  board[index] = mark;
  cells[index].innerText = mark;
  checkResult(mark);
}

// コンピューターの指し手ロジック
function computerMove() {
  if (!isGameActive) return;

  // 1. 空いているマスをすべて取得
  const emptyIndices = [];
  for (let i = 0; i < board.length; i++) {
    if (board[i] === '') {
      emptyIndices.push(i);
    }
  }

  if (emptyIndices.length === 0) return;

  let selectedIndex = null;

  // CPUが勝てるマスがあればそこに打つ
  selectedIndex = findBestWinningMove(cpuMark, emptyIndices);

  // プレイヤーが次に勝ちそうなマスがあれば防ぐ
  if (selectedIndex === null) {
    selectedIndex = findBestWinningMove(playerMark, emptyIndices);
  }

  // なければ空いているマスからランダムに選択
  if (selectedIndex === null) {
    const randomIndex = Math.floor(Math.random() * emptyIndices.length);
    selectedIndex = emptyIndices[randomIndex];
  }

  makeMove(selectedIndex, cpuMark);
  isCpuThinking = false;

  if (isGameActive) {
    currentPlayer = playerMark;
    updateStatusMessage();
  }
}

// 指定したマークがあと1手で揃うマスを探す補助関数
function findBestWinningMove(mark, emptyIndices) {
  for (let index of emptyIndices) {
    // 試しにマークを置いて勝てるかシミュレーション
    board[index] = mark;
    let isWin = winPatterns.some(pattern => {
      const [a, b, c] = pattern;
      return board[a] === mark && board[b] === mark && board[c] === mark;
    });
    board[index] = ''; // 元に戻す

    if (isWin) {
      return index;
    }
  }
  return null;
}

// 勝敗判定
function checkResult(lastMark) {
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

  // 引き分け判定
  if (!board.includes('')) {
    statusDisplay.innerText = '引き分けです！ 🤝';
    isGameActive = false;
    return;
  }
}

// ゲーム初期化（先攻/後攻の設定含む）
function resetGame() {
  board = ['', '', '', '', '', '', '', '', ''];
  isGameActive = true;
  isCpuThinking = false;
  currentPlayer = '○';

  cells.forEach(cell => {
    cell.innerText = '';
  });

  // 選択されている手番（先攻/後攻）を取得
  const selectedTurn = document.querySelector('input[name="player-turn"]:checked').value;

  if (selectedTurn === 'first') {
    playerMark = '○';
    cpuMark = '×';
    updateStatusMessage();
  } else {
    playerMark = '×';
    cpuMark = '○';
    updateStatusMessage();
    // 後攻の場合、CPUが先攻（○）として最初の手を打つ
    isCpuThinking = true;
    setTimeout(computerMove, 600);
  }
}

// イベントリスナの登録
cells.forEach(cell => {
  cell.addEventListener('click', handleCellClick);
});
resetButton.addEventListener('click', resetGame);
turnRadios.forEach(radio => {
  radio.addEventListener('change', resetGame);
});

// 初回起動
updateStatusMessage();