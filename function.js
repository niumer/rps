

function getComputerChoice() {
    const theNextNumber = Math.random() * 3;
    if (theNextNumber <= 1) {
        return "rock";
    } else if (theNextNumber <= 2) {
        return "paper";
    } else return "scissors";
}


// 不再需要 getHumanChoice，直接用按钮事件传递


let humanScore = 0;
let computerScore = 0;
let gameOver = false;

function playRound(humanChoice, computerChoice) {
    if (!humanChoice) {
        return "Invalid input!";
    }
    const player = humanChoice.toLowerCase().trim();
    if (computerChoice === player) {
        return `Draw! ${player} equals ${computerChoice}`;
    } else if (
        (computerChoice === "rock" && player === "paper") ||
        (computerChoice === "scissors" && player === "rock") ||
        (computerChoice === "paper" && player === "scissors")
    ) {
        humanScore++;
        return `You win! ${player} beats ${computerChoice}`;
    } else {
        computerScore++;
        return `You lose! ${computerChoice} beats ${player}`;
    }
}


function playGame() {
    let humanScore = 0;
    let computerScore = 0;
    for (let round = 1; round <= 5; round++) {
        const human = getHumanChoice();
        const computer = getComputerChoice();
        const result = playRound(human, computer);
        console.log(`Round ${round}:`);
        console.log(`You chose: ${human}, Computer chose: ${computer}`);
        console.log(result);
        if (result.startsWith('Win')) {
            humanScore++;
        } else if (result.startsWith('Lose')) {
            computerScore++;
        }
        console.log(`Score: You ${humanScore} : Computer ${computerScore}`);
        console.log('----------------------');
    }
    if (humanScore > computerScore) {
        console.log('Congratulations! You win the game!');
    } else if (humanScore < computerScore) {
        console.log('Sorry, you lost the game.');
    } else console.log("It's a tie")
}

    // UI 相关
    const resultDiv = document.getElementById('result');
    const scoreDiv = document.getElementById('score');
    const buttons = document.querySelectorAll('#buttons button');

    function updateScore() {
        scoreDiv.textContent = `Score: You ${humanScore} : Computer ${computerScore}`;
    }

    function checkWinner() {
        if (humanScore >= 5) {
            resultDiv.textContent = 'Congratulations! You win the game!';
            gameOver = true;
        } else if (computerScore >= 5) {
            resultDiv.textContent = 'Sorry, you lost the game.';
            gameOver = true;
        }
    }

    buttons.forEach(btn => {
        btn.addEventListener('click', function() {
            if (gameOver) return;
            const playerSelection = btn.id;
            const computerSelection = getComputerChoice();
            const roundResult = playRound(playerSelection, computerSelection);
            resultDiv.textContent = `You chose: ${playerSelection}, Computer chose: ${computerSelection}. ${roundResult}`;
            updateScore();
            checkWinner();
        });
    });

    updateScore();

