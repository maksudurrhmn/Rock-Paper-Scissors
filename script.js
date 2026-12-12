// ==============================
// Game State
// ==============================

let userScore = 0;
let comScore = 0;

// ==============================
// DOM Elements
// ==============================

const options = document.querySelectorAll('.choice');
const result = document.querySelector('#result');

const userOption = document.querySelector('#user-choice');
const comOption = document.querySelector('#com-choice');

const userScoreBoard = document.querySelector('#user-score');
const comScoreBoard = document.querySelector('#com-score');

const newGame = document.querySelector('#new-game');

const choices = ['rock', 'paper', 'scissor'];

// ==============================
// Computer Choice
// ==============================

const getComputerChoice = () => {
  const randomValue = new Uint32Array(1);
  const max = Math.floor(0x100000000 / choices.length) * choices.length;

  let value;

  do {
    crypto.getRandomValues(randomValue);
    value = randomValue[0];
  } while (value >= max);

  return choices[value % choices.length];
};

// ==============================
// Reset Game
// ==============================

const resetGame = () => {
  userScore = 0;
  comScore = 0;

  userScoreBoard.textContent = userScore;
  comScoreBoard.textContent = comScore;

  userOption.textContent = '-';
  comOption.textContent = '-';

  result.textContent = 'Play your move!';
  result.style.backgroundColor = '#081b31';
};

// ==============================
// Update Result
// ==============================

const showResult = (message, backgroundColor) => {
  result.textContent = message;
  result.style.backgroundColor = backgroundColor;
};

// ==============================
// Determine Winner
// ==============================

const playGame = (userChoice) => {
  if (!choices.includes(userChoice)) {
    return;
  }

  const computerChoice = getComputerChoice();

  userOption.textContent = `You chose - ${userChoice}`;
  comOption.textContent = `Computer chose - ${computerChoice}`;

  // Draw
  if (userChoice === computerChoice) {
    showResult("It's a draw!", '#081b31');
    return;
  }

  // Determine winner
  const userWins =
    (userChoice === 'rock' && computerChoice === 'scissor') ||
    (userChoice === 'paper' && computerChoice === 'rock') ||
    (userChoice === 'scissor' && computerChoice === 'paper');

  if (userWins) {
    userScore++;
    userScoreBoard.textContent = userScore;

    showResult('You win!', 'green');
  } else {
    comScore++;
    comScoreBoard.textContent = comScore;

    showResult('Computer wins!', 'red');
  }
};

// ==============================
// Event Listeners
// ==============================

options.forEach((choice) => {
  choice.addEventListener('click', () => {
    playGame(choice.id);
  });
});

newGame.addEventListener('click', resetGame);
