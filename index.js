const readline = require("readline");
const questions = require("./questions");

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout,
});

let score = 0;
let current = 0;

console.log("🎮 Welcome to the Trivia CLI Game!\n");

function askQuestion() {
  if (current >= questions.length) {
    return endGame();
  }

  const q = questions[current];
  console.log(`\nQ${current + 1}: ${q.question}`);
  q.choices.forEach((choice, i) => console.log(`  ${i + 1}. ${choice}`));

  rl.question("Your answer (enter number): ", (input) => {
    const choiceIndex = parseInt(input) - 1;
    const userAnswer = q.choices[choiceIndex];

    if (userAnswer === q.answer) {
      console.log("✅ Correct!");
      score++;
    } else {
      console.log(`❌ Wrong. The correct answer was: ${q.answer}`);
    }

    current++;
    askQuestion();
  });
}

function endGame() {
  console.log(`\n🏁 Game over! You scored ${score}/${questions.length}`);
  rl.close();
}

askQuestion();
