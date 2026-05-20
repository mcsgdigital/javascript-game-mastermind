const board = document.getElementById('board');
const rowsDOM = document.getElementById('rows');
const submitButton = document.getElementById('submit-button');
const secretCodeCover = document.getElementById('cover');
const message = document.getElementById('message');
const messageTextTitle = message.querySelector('#message-title');
const messageText = message.querySelector('#message-text');
const buttonOK = message.querySelector('#button-ok');
const shade = document.getElementById('shade');
const settings = document.getElementById('settings');
const settingsButton = settings.querySelector('#settings-button');
const settingsPanel = settings.querySelector('#settings-panel');
const settingsOptions = settingsPanel.querySelectorAll('.option-button');
const optionPanelColours = document.getElementById('option-panel-colours');
const optionPanelStats = document.getElementById('option-panel-stats');
const colorPickerBackground = optionPanelColours.querySelector('#color-picker-bg');
const resetButton = document.getElementById('option-reset-stats');
const statsContent = optionPanelStats.querySelector('#stats-content');
const popup = document.getElementById('popup');
const popupButtonOK = popup.querySelector('#popup-button-ok');
const popupText = popup.querySelector('#popup-text');
const colors = ['red', 'green', 'blue', 'yellow'];
const feedbackColors = ['black', 'white'];
const secretCodePegs = document.querySelectorAll('#secret-code .peg');
const secretCode = [];

let numberOfRows = 10;
let currentRowIndex = 0;
let isFirstPanelOpen = false;

let gameStats = {
  gamesPlayed: 0,
  gamesWon: 0,
  currentStreak: 0,
  bestStreak: 0
};

window.addEventListener('DOMContentLoaded', function() { 
  LoadSettings();
  CreateGame();

  settingsButton.addEventListener('click', ToggleSettingsPanel);
  settingsOptions.forEach(option => {
    option.addEventListener('click', HandleSettingsOptionClick);
  });
  colorPickerBackground.addEventListener('input', function() {
    ChangeBackgroundColor(colorPickerBackground.value);
  });
  CheckIfStatsReset();
});

function CreateGame() {
  board.style.display = 'flex';
  for (let i = 0; i < numberOfRows; i++) {
    CreateRow();
  }

  // populate the secret code
  SetSecretCode();
  HighlightRowNumber();

  submitButton.addEventListener('click', HandleSubmitButtonClick);
  buttonOK.addEventListener('click', HideMessage);
}

function CreateRow() {
  const row = document.createElement('div');
  row.classList.add('row');
  // create row number
  const rowNumber = document.createElement('div');
  rowNumber.classList.add('row-number');
  rowNumber.textContent = numberOfRows - rowsDOM.children.length;
  row.appendChild(rowNumber);
  // create cells
  const pegs = document.createElement('div');
  pegs.classList.add('pegs');
  row.appendChild(pegs);
  for (let i = 0; i < 4; i++) {
    const cell = document.createElement('div');
    cell.classList.add('peg');
    cell.addEventListener('click', HandlePegClick);
    pegs.appendChild(cell);
  }
  // create feedback
  const feedback = document.createElement('div');
  feedback.classList.add('feedback');
  for (let i = 0; i < 4; i++) {
    const feedbackCell = document.createElement('div');
    feedbackCell.classList.add('cell');
    feedback.appendChild(feedbackCell);
  }
  row.appendChild(feedback);

  rowsDOM.appendChild(row);
}

function SetSecretCode() {
  secretCodeCover.style.display = 'block'; // Hide the secret code
  for (let i = 0; i < 4; i++) {
    const randomColor = colors[Math.floor(Math.random() * colors.length)];
    secretCode.push(randomColor);
    SetSecretCodePeg(i, randomColor);
  }
}

function SetSecretCodePeg(index, color) {
  secretCodePegs.forEach((peg, i) => {
    if (i === index) {
      peg.classList.add(color);
    }
  });
}

function HandlePegClick(event) {
  // Check if row is correct, if not return
  if(!CheckRow(event.target)) return;

  const peg = event.target;
  const currentColor = colors.find(color => peg.classList.contains(color));
  let nextColorIndex = 0;
  if (currentColor) {
    nextColorIndex = (colors.indexOf(currentColor) + 1) % colors.length;
    peg.classList.remove(currentColor);
  }
  peg.classList.add(colors[nextColorIndex]);
}

function CheckRow(peg) {
  const row = peg.closest('.row');
  const rowNumber = parseInt(row.querySelector('.row-number').textContent);
  return rowNumber === currentRowIndex + 1;
}

function HandleSubmitButtonClick() {
  const currentRow = rowsDOM.querySelectorAll('.row')[numberOfRows - currentRowIndex - 1];
  const pegs = currentRow.querySelectorAll('.pegs .peg');
  const feedbackCells = currentRow.querySelectorAll('.feedback .cell');

  const guess = Array.from(pegs).map(peg => {
    return colors.find(color => peg.classList.contains(color));
  });

  if (guess.includes(undefined)) return; // If any peg is not colored, ignore the submission
  
  const feedback = GetFeedback(guess);
  feedback.forEach((color, index) => {
    feedbackCells[index].classList.add(color);
  });

  if (feedback.every(color => color === 'black') && feedback.length === 4) {
    submitButton.disabled = true;
    submitButton.removeEventListener('click', HandleSubmitButtonClick);
    secretCodeCover.style.display = 'none'; // Reveal the secret code
    gameStats.gamesPlayed++;
    gameStats.gamesWon++;
    gameStats.currentStreak++;
    if (gameStats.currentStreak > gameStats.bestStreak) {
      gameStats.bestStreak = gameStats.currentStreak;
    }
    SaveSettings();
    CheckIfStatsReset();
    DisplayMessage('Congratulations!', 'You guessed the secret code!');
    return;
  }

  if(currentRowIndex < numberOfRows - 1) {
    currentRowIndex++;
  } else {
    submitButton.disabled = true;
    submitButton.removeEventListener('click', HandleSubmitButtonClick);
    secretCodeCover.style.display = 'none'; // Reveal the secret code
    gameStats.gamesPlayed++;
    gameStats.currentStreak = 0;
    SaveSettings();
    CheckIfStatsReset();
    DisplayMessage('Game Over', 'You have used all your attempts.');
    return;
  }

  HighlightRowNumber();
}

function GetFeedback(guess) {
  const feedback = [];
  const secretCodeCopy = [...secretCode];

  // First pass for black pegs
  guess.forEach((color, index) => {
    if (color === secretCode[index]) {
      feedback.push('black');
      secretCodeCopy[index] = null; // Mark as used
    }
  });

  // Second pass for white pegs
  guess.forEach((color, index) => {
    if (color !== secretCode[index]) {
      const whiteIndex = secretCodeCopy.indexOf(color);
      if (whiteIndex !== -1) {
        feedback.push('white');
        secretCodeCopy[whiteIndex] = null; // Mark as used
      }
    }
  });

  return feedback;
}

function DisplayMessage(title, text) {
  shade.style.display = 'block';
  messageTextTitle.textContent = title;
  messageText.textContent = text;
  message.style.display = 'block';
}

function HideMessage() {
  shade.style.display = 'none';
  message.style.display = 'none';
  submitButton.disabled = false;
  buttonOK.removeEventListener('click', HideMessage);
  OfferPlayAgain();
}

function OfferPlayAgain() {
  submitButton.textContent = 'PLAY AGAIN?';
  submitButton.addEventListener('click', function playAgain() {
    ClearBoard();
    submitButton.textContent = 'CHECK';
    submitButton.removeEventListener('click', playAgain);
    submitButton.addEventListener('click', HandleSubmitButtonClick);
  });
}

function ClearBoard() {
  // Clear rows
  rowsDOM.replaceChildren();
  // Clear secret code
  secretCodePegs.forEach(peg => {
    colors.forEach(color => peg.classList.remove(color));
  });
  // Reset game state
  secretCode.length = 0;
  currentRowIndex = 0;
  CreateGame();
}

function ToggleSettingsPanel() {
  if (isFirstPanelOpen) {
    settingsPanel.style.display = 'none';
    optionPanelColours.style.display = 'none';
    optionPanelStats.style.display = 'none';
    isFirstPanelOpen = false;
  } else {
    settingsPanel.style.display = 'block';
    isFirstPanelOpen = true;
  }
}

function HandleSettingsOptionClick(event) {
  const option = event.target;
  if (option.id === 'option-stats') {
    settingsPanel.style.display = 'none';
    optionPanelStats.style.display = optionPanelStats.style.display === 'block' ? 'none' : 'block';
  } else if (option.id === 'option-colors') {
    settingsPanel.style.display = 'none';
    optionPanelColours.style.display = optionPanelColours.style.display === 'block' ? 'none' : 'block';
  } else if (option.id === 'option-reset-stats') {
    HandleResetStats();
  }
}

function ChangeBackgroundColor(color) {
  board.style.backgroundColor = color;
  SaveSettings();
}

function LoadSettings() {
  const data = JSON.parse(localStorage.getItem('mastermindDATA'));
  
  if (data) {
    board.style.backgroundColor = data.settings.backgroundColor || board.style.backgroundColor;
    gameStats.gamesPlayed = data.gamesPlayed || gameStats.gamesPlayed;
    gameStats.gamesWon = data.gamesWon || gameStats.gamesWon;
    gameStats.currentStreak = data.currentStreak || gameStats.currentStreak;
    gameStats.bestStreak = data.bestStreak || gameStats.bestStreak;

    UpdateStatsContent();
  }
}

function SaveSettings() {
  const data = {
    settings: {
      backgroundColor: board.style.backgroundColor
    },
    gamesPlayed: gameStats.gamesPlayed,
    gamesWon: gameStats.gamesWon,
    currentStreak: gameStats.currentStreak,
    bestStreak: gameStats.bestStreak
  };
  localStorage.setItem('mastermindDATA', JSON.stringify(data));
  UpdateStatsContent();
}

function UpdateStatsContent() {
  statsContent.querySelector('#games-played').textContent = gameStats.gamesPlayed;
  statsContent.querySelector('#games-won').textContent = gameStats.gamesWon;
  statsContent.querySelector('#current-streak').textContent = gameStats.currentStreak;
  statsContent.querySelector('#best-streak').textContent = gameStats.bestStreak;
}

function HandleResetStats() {
  const hasStats = CheckIfStatsReset();
  if (!hasStats) return;

  gameStats = {
    gamesPlayed: 0,
    gamesWon: 0,
    currentStreak: 0,
    bestStreak: 0
  };
  SaveSettings();
  ToggleSettingsPanel();
  CheckIfStatsReset();
  popupText.textContent = 'Statistics\nhave been reset.';
  popup.style.display = 'block';
  popupButtonOK.addEventListener('click', HidePopup);
}

function HidePopup() {
  popup.style.display = 'none';
  popupButtonOK.removeEventListener('click', HidePopup);
}

function CheckIfStatsReset() {
  let hasStats = gameStats.gamesPlayed > 0 || gameStats.gamesWon > 0 || gameStats.currentStreak > 0 || gameStats.bestStreak > 0;
  if (!hasStats) {
    resetButton.classList.remove('warning');
    resetButton.classList.add('greyedOut');
  } else {
    resetButton.classList.remove('greyedOut');
    resetButton.classList.add('warning');
  }

  return hasStats;
}

function HighlightRowNumber() {
  const rows = rowsDOM.querySelectorAll('.row');
  rows.forEach((row, index) => {
    const rowNumber = row.querySelector('.row-number');
    if (index === numberOfRows - currentRowIndex - 1) {
      rowNumber.classList.add('highlight');
    } else {
      rowNumber.classList.remove('highlight');
    }
  });
}