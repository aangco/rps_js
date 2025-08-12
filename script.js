function getHumanChoice() {
  let hChoice = String(window.prompt("Choose rock, paper, scissors!", ""));
  return hChoice.toLowerCase();
}

let humanScore = 0;
let computerScore = 0;

function playGame() {

  function getComputerChoice() {
    let choice = Math.random();
    if (choice < 0.33) {
      return "The computer chose Rock!";
    } else if (choice < 0.66 && choice > 0.33) {
      return "The computer chose Paper!";
    } else {
      return "The computer chose Scissors!";
    }
  }

  const computerChoice = getComputerChoice();

  function playRound(humanChoice, computerChoice) {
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
      console.log("You chose rock, and the computer chose paper! You lose!");
      return computerScore++;
    } else if (
      humanChoice == "rock" &&
      computerChoice == "The computer chose Rock!"
    ) {
      console.log("You both chose rock! It's a tie!");
    } else if (
      humanChoice == "paper" &&
      computerChoice == "The computer chose Scissors!"
    ) {
      console.log(
        "You chose paper, and the computer chose scissors! You lose!"
      );
      return computerScore++;
    } else if (
      humanChoice == "paper" &&
      computerChoice == "The computer chose Paper!"
    ) {
      console.log("You both chose paper! It's a tie!");
    } else if (
      humanChoice == "paper" &&
      computerChoice == "The computer chose rock!"
    ) {
      console.log("You chose paper, and the computer chose rock! You win!");
      return humanScore++;
    } else if (
      humanChoice == "scissors" &&
      computerChoice == "The computer chose Scissors!"
    ) {
      console.log("You both chose scissors! It's a tie!");
    } else if (
      humanChoice == "scissors" &&
      computerChoice == "The computer chose Paper!"
    ) {
      console.log("You chose scissors, and the computer chose paper! You win!");
      return humanScore++;
    } else if (
      humanChoice == "scissors" &&
      computerChoice == "The computer chose rock!"
    ) {
      console.log("You chose scissors, and the computer chose rock! You lose!");
      return computerScore++;
    }
  }
  let humanChoice = getHumanChoice();
  playRound(humanChoice, computerChoice);

  console.log("Human Score: " + humanScore);
  console.log("Computer Score: " + computerScore);
}

playGame();
playGame();
playGame();
playGame();
playGame();
