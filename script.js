// randomly generate a choice
// Declare a variable called choice that produces a random number between 0 and 1
// If choice is less than 0.33, then display Rock
// If choice is less than 0.66 and greater than 0.33, then display Paper
// Otherwise, display Scissors

    let choice = Math.random();

function getComputerChoice () {
    if (choice < 0.33) {
        console.log("Rock!"); 
    } else if (choice < 0.66 && choice > 0.33) {
        console.log("Paper!");
    } else {
        console.log("Scissors!");
    }
    
}

getComputerChoice()
console.log(choice)