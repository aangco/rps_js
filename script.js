// randomly generate a choice
// - Declare a variable called choice that produces a random number between 0 and 1
// - If choice is less than 0.33, then display Rock
// - If choice is less than 0.66 and greater than 0.33, then display Paper
// - Otherwise, display Scissors

let choice = Math.random();

function getComputerChoice() {
  if (choice < 0.33) {
    return "The computer chose Rock!";
  } else if (choice < 0.66 && choice > 0.33) {
    return "The computer chose Paper!";
  } else {
    return "The computer chose Scissors!";
  }
}

// Get the Human's choice
// - prompt the user to enter in a a choice between rock, paper, scissors
// - show this in the console log

function getHumanChoice() {
  return String(window.prompt("Choose rock, paper, scissors!", ""));
}


function playRound() {
  if (
    humanChoice == "rock" &&
    computerChoice == "The computer chose Scissors!"
  ) {
    console.log("You chose rock, and the computer chose scissors! You win!");
    return humanScore++;
  } else if (
    humanChoice == "rock" &&
    computerChoice == "The computer chose Paper!"
  ) {
    let computerScore = computerScore++;
    console.log("You chose rock, and the computer chose paper! You lose!");
    return computerScore++;
  } else if (
    humanChoice == "rock" &&
    computerChoice == "The computer chose Rock!"
  ) {
    console.log("You both chose rock! It's a tie!");
  }
}

const humanChoice = getHumanChoice();
const computerChoice = getComputerChoice();
let humanScore = 0;
let computerScore = 0;

playRound();

console.log("You chose " + humanChoice + "!");
console.log(computerChoice);

console.log("Human Score: " + humanScore);
console.log("Computer Score: " + computerScore);
