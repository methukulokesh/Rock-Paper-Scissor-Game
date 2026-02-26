const images = document.querySelectorAll("img");
const resultDisplay = document.querySelector(".result");
const userChoiceDisplay = document.querySelector(".user-choice");
const computerChoiceDisplay = document.querySelector(".computer-choice");
const userScoreDisplay = document.querySelector(".user-points");
const computerScoreDisplay = document.querySelector(".computer-points");

let userScore = 0;
let computerScore = 0;


images.forEach(img => {
  img.addEventListener('error', () => {
    img.src = `https://via.placeholder.com/100?text=${img.alt}`;
    img.style.background = '#444';
    img.style.width = '100px';
    img.style.height = '100px';
  });
});

images.forEach((img) => {
  img.addEventListener("click", () => {
    const computerTurn = computerChoice();
    const result = gamePlay(img.id, computerTurn);
    userChoiceDisplay.textContent = img.id;
    computerChoiceDisplay.textContent = computerTurn;
    resultDisplay.textContent = result;
  });
});


function computerChoice() {
  const choices = ["rock", "paper", "scissor"];
  const randomChoice = Math.floor(Math.random() * choices.length);
  return choices[randomChoice];
}


function gamePlay(userSelection, computerSelection) {
  if (userSelection === computerSelection) {
    return "It is a tie..!";
  } else if (
    (userSelection === "rock" && computerSelection === "scissor") ||
    (userSelection === "paper" && computerSelection === "rock") ||
    (userSelection === "scissor" && computerSelection === "paper")
  ) {
    userScore++;
    userScoreDisplay.textContent = userScore;
    return "Hurrah! You win..! " + userSelection + " beats " + computerSelection;
  } else {
    computerScore++;
    computerScoreDisplay.textContent = computerScore;
    return "Oops! You lose...! " + computerSelection + " beats " + userSelection;
  }
}