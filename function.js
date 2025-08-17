

function getComputerChoice() {
    const theNextNumber = Math.random() * 3;
    if (theNextNumber <= 1) {
        return "rock";
    } else if (theNextNumber <= 2) {
        return "paper";
    } else return "scissors";
}

function getHumanChoice() {
    const answer = window.prompt("Enter Your Choice", "rock / paper / scissors");
    return answer;
}

let humanScore = 0;
let computerScore = 0;

function playRound(humanChoice, computerChoice) {
    if (!humanChoice) {
        return "Invalid input!";
    }
    if (computerChoice == humanChoice.toLowerCase().trim()) {
        return `Draw ${humanChoice} equal to ${computerChoice}`;
    } else if (computerChoice == "rock" && humanChoice.toLowerCase().trim() == "paper") {
        return `Win ${humanChoice} beats ${computerChoice}`;
    } else if (computerChoice == "scissors" && humanChoice.toLowerCase().trim() == "rock") {
        return `Win ${humanChoice} beats ${computerChoice}`;
    } else if (computerChoice == "paper" && humanChoice.toLowerCase().trim() == "scissors") {
        return `Win ${humanChoice} beats ${computerChoice}`;
    } else return `Lose ${computerChoice} beats ${humanChoice}`;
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
    } else {
        console.log('It\'s a tie!');
    }
}

playGame();

