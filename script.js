let playerScore = 0;
let computerScore = 0;

const choices = document.querySelectorAll('.choice');
const resultText = document.getElementById('result-text');
const playerScoreElement = document.getElementById('player-score');
const computerScoreElement = document.getElementById('computer-score');
const playerHand = document.getElementById('player-hand');
const computerHand = document.getElementById('computer-hand');
const restartBtn = document.getElementById('restart-btn');
const resetGameBtn = document.getElementById('reset-game-btn');

choices.forEach(choice => {
    choice.addEventListener('click', playGame);
});

restartBtn.addEventListener('click', restartGame);
resetGameBtn.addEventListener('click', resetGame);

function playGame(e) {
    const playerChoice = e.currentTarget.id;
    const computerChoice = getComputerChoice();

    // Trigger the shaking animation
    playerHand.classList.add('shake');
    computerHand.classList.add('shake');

    setTimeout(() => {
        // Stop shaking and show choices
        playerHand.classList.remove('shake');
        computerHand.classList.remove('shake');

        showHands(playerChoice, computerChoice);

        const result = determineWinner(playerChoice, computerChoice);
        displayResult(result, playerChoice, computerChoice);
        updateScores(result);
    }, 800); // Match the duration of the shaking animation
}

function getComputerChoice() {
    const choices = ['rock', 'paper', 'scissors'];
    const randomIndex = Math.floor(Math.random() * choices.length);
    return choices[randomIndex];
}

function showHands(playerChoice, computerChoice) {
    // Update the images based on choices
    playerHand.src = `${playerChoice}.png`;
    computerHand.src = `${computerChoice}.png`;
}

function determineWinner(playerChoice, computerChoice) {
    if (playerChoice === computerChoice) return 'draw';
    if (
        (playerChoice === 'rock' && computerChoice === 'scissors') ||
        (playerChoice === 'paper' && computerChoice === 'rock') ||
        (playerChoice === 'scissors' && computerChoice === 'paper')
    ) {
        return 'win';
    } else {
        return 'lose';
    }
}

function displayResult(result) {
    resultText.textContent = result === 'win' ? 'You Win!' : result === 'lose' ? 'You Lose!' : 'It\'s a Draw!';
    resultText.className = result;
}

function updateScores(result) {
    if (result === 'win') {
        playerScore++;
        playerScoreElement.textContent = playerScore;
        playerScoreElement.classList.add('animate-score');
    } else if (result === 'lose') {
        computerScore++;
        computerScoreElement.textContent = computerScore;
        computerScoreElement.classList.add('animate-score');
    }
}

function restartGame() {
    resultText.textContent = 'Make your choice!';
    playerHand.src = 'hand.png';
    computerHand.src = 'hand.png';
}

function resetGame() {
    playerScore = 0;
    computerScore = 0;
    playerScoreElement.textContent = playerScore;
    computerScoreElement.textContent = computerScore;
    resultText.textContent = 'Make your choice!';
    playerHand.src = 'hand.png';
    computerHand.src = 'hand.png';
}
