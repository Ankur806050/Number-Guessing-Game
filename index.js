
import readline from "node:readline/promises";

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

async function main() {
    console.log("Welcome to the Number Guessing Game!");
    console.log("I'm thinking of a number between 1 and 100.");
    console.log("You have some chances to guess the correct number based on difficulty level.\n");

    console.log("Please select the difficulty level:");
    console.log("1. Easy(10 chances)");
    console.log("2. Medium(5 chances)");
    console.log("3. Hard(3 chances)");

    const difficulty = Number(await rl.question("Enter your choice: "));
    let chancesLeft = 0;

    switch (difficulty) {
        case 1:
            console.log("Great! You have selected the Easy difficulty level.");
            chancesLeft = 10;
            break;
        case 2:
            console.log("Great! You have selected the Medium difficulty level.");
            chancesLeft = 5;
            break;
        case 3:
            console.log("Great! You have selected the Hard difficulty level.");
            chancesLeft = 3;
            break;
        default:
            console.log("Invalid choice!!");
            rl.close();
            return;
    }

    console.log("Let's start the Game!");

    let generatedNum = Math.floor(Math.random() * 100) + 1;
    let attempts = 0;

    while (chancesLeft > 0) {
        let enteredNum = Number(await rl.question("Enter your guess: "));
        attempts++;

        if (enteredNum === generatedNum) {
            console.log(`Congratulations! You guessed the correct number in ${attempts} attempts.`);
            rl.close();
            return;
        }

        chancesLeft--;

        if (generatedNum < enteredNum) {
            console.log(`Incorrect! The number is less than ${enteredNum}.`);
        } else {
            console.log(`Incorrect! The number is greater than ${enteredNum}.`);
        }

        console.log(`Chances remaining: ${chancesLeft}`);
    }

    console.log(`Game over! The correct number was ${generatedNum}.`);
    rl.close();
}

main();
