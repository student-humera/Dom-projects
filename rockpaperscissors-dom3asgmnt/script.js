       //1.DOM selection
        const choiceBtns = document.querySelectorAll(".choice-btn");
        const userChoiceSpan = document.getElementById("user-choice");
        const computerChoiceSpan = document.getElementById("computer-choice");
        const resultDiv = document.getElementById("result");
        const userScoreSpan = document.getElementById("user-score");
        const computerScoreSpan = document.getElementById("computer-score");
        const resetBtn = document.getElementById("reset-btn");

        let userScore = 0;
        let computerScore = 0;
        const choices = ["rock", "paper", "scissors"];

        // 2. COMPUTER CHOICE LOGIC
        function getComputerChoice() {
            const randomIndex = Math.floor(Math.random() * 3);
            return choices[randomIndex];
        }

        // 3. CAPITALIZE FIRST LETTER
        function capitalize(word) {
            return word.charAt(0).toUpperCase() + word.slice(1);
        }

        // 4. WINNER LOGIC
        function getWinner(user, computer) {
            if (user === computer) return "draw";
            
            if (
                (user === "rock" && computer === "scissors") ||
                (user === "paper" && computer === "rock") ||
                (user === "scissors" && computer === "paper")
            ) {
                return "user";
            } else {
                return "computer";
            }
        }
        // 5. PLAY GAME FUNCTION
        function playGame(userChoice) {
            const computerChoice = getComputerChoice();
            const winner = getWinner(userChoice, computerChoice);

            // Update DOM with choices
            userChoiceSpan.textContent = capitalize(userChoice);
            computerChoiceSpan.textContent = capitalize(computerChoice);

            // Update result and score
            resultDiv.className = ""; // reset classes
            if (winner === "user") {
                resultDiv.textContent = "You Win!";
                resultDiv.classList.add("result-win");
                userScore++;
                userScoreSpan.textContent = userScore;
            } else if (winner === "computer") {
                resultDiv.textContent = "You Lose!";
                resultDiv.classList.add("result-lose");
                computerScore++;
                computerScoreSpan.textContent = computerScore;
            } else {
                resultDiv.textContent = "It's a Draw!";
                resultDiv.classList.add("result-draw");
            }
        }

        // 6. RESET GAME LOGIC
        function resetGame() {
            userScore = 0;
            computerScore = 0;
            userScoreSpan.textContent = "0";
            computerScoreSpan.textContent = "0";
            userChoiceSpan.textContent = "-";
            computerChoiceSpan.textContent = "-";
            resultDiv.textContent = "Choose an option to start!";
            resultDiv.className = "";
        }

        // 7. EVENT LISTENERS
        choiceBtns.forEach(btn => {
            btn.addEventListener("click", () => {
                const userChoice = btn.dataset.choice;
                playGame(userChoice);
            });
        });

        resetBtn.addEventListener("click", resetGame);