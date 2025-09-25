function getRandomComputerResult() {
    const options = ["Rock", "Paper", "Scissors"];
    const randomConcept = Math.floor(Math.random() * options.length);
    return options[randomConcept];
}

function roundWinner(player, computer) {
    return(
        (player === "Rock" && computer === "Scissors") ||
        (player === "Scissors" && computer === "Paper") ||
        (player === "Paper" && computer === "Rock")
    );
}

let playerScore = 0;
let computerScore = 0;

function eachRoundResult(userChoice) {
    const computerChoice = getRandomComputerResult();
    
    if (roundWinner(userChoice, computerChoice)) {
        playerScore++;
        return `Player won the round! ${userChoice} beats ${computerChoice}`;
    } else if (userChoice === computerChoice) {
        return `Game-Tie! you both selected ${userChoice}`;
    } else{
        computerScore++;
        return `Computer won the round! ${computerChoice} beats ${userChoice}`;
    }
}

const playerScoreSpan = document.getElementById("player-score");
const computerScoreSpan = document.getElementById("computer-score");
const roundResultText = document.getElementById("results-msg");
const gameResultText = document.getElementById("winner-msg");
const displayOptions = document.querySelector(".options-container");
const resetButton = document.getElementById("reset-game-btn");

function displayResult(userChoice) {
    roundResultText.innerText = eachRoundResult(userChoice);
    playerScoreSpan.innerText = playerScore;
    computerScoreSpan.innerText = computerScore;

    if (playerScore === 5) {
        gameResultText.innerText = `Player has won the game with ${playerScore} points`;
        resetButton.style.display = "block";
        displayOptions.style.display = "none";
    } else if (computerScore === 5) {
        gameResultText.innerText = `Computer has won the game with ${computerScore} points`;
        resetButton.style.display = "block";
        displayOptions.style.display = "none";
    }
}

function newGame() {
    playerScore = 0;
    computerScore = 0;
    playerScoreSpan.innerText = playerScore;
    computerScoreSpan.innerText = computerScore;
    resetButton.style.display = "none";
    displayOptions.style.display = "block";
    roundResultText.innerText = "";
    gameResultText.innerText = "";
}

resetButton.addEventListener("click", newGame);

const rockButton = document.getElementById("Rbtn");
const paperButton = document.getElementById("Pbtn");
const scissorsButton = document.getElementById("Sbtn");

rockButton.addEventListener("click", function () {
    displayResult("Rock");
});

paperButton.addEventListener("click", function () {
    displayResult("Paper");
});

scissorsButton.addEventListener("click", function () {
    displayResult("Scissors");
});