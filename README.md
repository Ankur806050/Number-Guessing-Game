# Number Guessing Game

A simple command-line Number Guessing Game built using **JavaScript and Node.js**. The computer generates a random number between 1 and 100, and the player has to guess it within a limited number of attempts based on the selected difficulty level.

This project is part of my JavaScript practice through [roadmap.sh](https://roadmap.sh/projects/number-guessing-game).

## Features

- Random number generation between 1 and 100.
- Three difficulty levels:
  - **Easy:** 10 chances
  - **Medium:** 5 chances
  - **Hard:** 3 chances
- Provides hints after every incorrect guess.
- Tracks the number of attempts taken.
- Displays the correct number when the player runs out of chances.
- Interactive command-line interface.

## Technologies Used

- JavaScript
- Node.js
- Node.js Readline Promises API

## Prerequisites

Make sure you have [Node.js](https://nodejs.org/) installed on your system.

## How to Run

1. Clone this repository:

   ```bash
   git clone <your-repository-url>
   ```

2. Navigate to the project directory:

   ```bash
   cd number-guessing-game
   ```

3. Run the game:

   ```bash
   node index.js
   ```

## How to Play

1. Start the game using the command above.
2. Select a difficulty level (1, 2, or 3).
3. Enter your guess between 1 and 100.
4. The game will tell you whether the generated number is higher or lower than your guess.
5. Keep guessing until you find the correct number or run out of chances.

## Example Gameplay

```text
Welcome to the Number Guessing Game!
I'm thinking of a number between 1 and 100.
You have some chances to guess the correct number based on difficulty level.

Please select the difficulty level:
1. Easy(10 chances)
2. Medium(5 chances)
3. Hard(3 chances)

Enter your choice: 1

Great! You have selected the Easy difficulty level.
Let's start the Game!

Enter your guess: 50
Incorrect! The number is greater than 50.

Enter your guess: 75
Incorrect! The number is less than 75.

Enter your guess: 65
Congratulations! You guessed the correct number in 3 attempts.
```

*Note: The example is illustrative; the generated number is random.*

## Concepts Practiced

Through this project, I practised:

- JavaScript variables and data types.
- Conditional statements and switch-case.
- Loops and loop termination conditions.
- Functions and asynchronous programming.
- `async/await` for handling user input.
- Node.js modules and the Readline API.
- Random number generation using `Math.random()` and `Math.floor()`.

## Author

Created as part of my journey to improve JavaScript and problem-solving skills through hands-on projects.