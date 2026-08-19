function getComputerChoice() {
  const choices = ['rock', 'paper', 'scissors'];
  const randomIndex = Math.floor(Math.random() * choices.length);
  return choices[randomIndex];
}

function gethumanChoice() {
    const choices = ['rock', 'paper', 'scissors'];
    let humanChoice = prompt("Enter your choice (rock, paper, or scissors):").toLowerCase();
    while (!choices.includes(humanChoice)) {
        humanChoice = prompt("Invalid choice. Please enter rock, paper, or scissors:").toLowerCase();
    }
    return humanChoice;
}
let computerScore = 0;
let humanScore = 0;

function playRound(humanChoice, computerChoice) {
    if (humanChoice === computerChoice) {
        return "It's a tie!";
    } else if (
        (humanChoice === "rock" && computerChoice === "scissors") ||
        (humanChoice === "paper" && computerChoice === "rock") ||
        (humanChoice === "scissors" && computerChoice === "paper")
    ) {
        humanScore++;
        return "You win this round!";
    } else {
        computerScore++;
        return "Computer wins this round!";
    }
}

function playgame(){
    let i;
    for( i=0; i<5; i++){
        const humanChoice = gethumanChoice();
        const computerChoice = getComputerChoice();
        const result = playRound(humanChoice, computerChoice);
        console.log(`Round ${i + 1}: You chose ${humanChoice}, Computer chose ${computerChoice}. ${result}`);
    }
}

playgame();
if(humanScore > computerScore){
    console.log(`You won the game! Final Score - You: ${humanScore}, Computer: ${computerScore}`);
}
else if(humanScore < computerScore){
    console.log(`Computer won the game! Final Score - You: ${humanScore}, Computer: ${computerScore}`);
}
else {
    console.log(`The game is a tie! Final Score - You: ${humanScore}, Computer: ${computerScore}`);
}