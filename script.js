const emojis = ['🍎','🍌','🍓','🍇','🍉','🍒','🥭','🍍'];

let board = document.getElementById("gameBoard");
let firstCard = null;
let secondCard = null;
let lockBoard = false;

let score = 0;
let time = 0;
let timerInterval;

let matchedPairs = 0;
const totalPairs = 8;

// Timer
function startTimer() {
    timerInterval = setInterval(() => {
        time++;
        document.getElementById("timer").innerText = time;
    }, 1000);
}

// Setup / Restart Game
function setupGame() {
    board.innerHTML = "";
    score = 0;
    time = 0;
    matchedPairs = 0;
    firstCard = secondCard = null;
    lockBoard = false;

    document.getElementById("score").innerText = score;
    document.getElementById("timer").innerText = time;
    document.getElementById("gameOver").innerText = "";

    clearInterval(timerInterval);
    startTimer();

    let cards = [...emojis, ...emojis];
    cards.sort(() => 0.5 - Math.random());

    cards.forEach(emoji => {
        const card = document.createElement("div");
        card.className = "card";
        card.innerText = "?";
        card.dataset.emoji = emoji;

        card.addEventListener("click", () => flipCard(card));
        board.appendChild(card);
    });
}

// Card flip logic
function flipCard(card) {
    if (lockBoard || card === firstCard || card.classList.contains("flipped")) return;

    card.innerText = card.dataset.emoji;
    card.classList.add("flipped");

    if (!firstCard) {
        firstCard = card;
    } else {
        secondCard = card;
        lockBoard = true;

        if (firstCard.dataset.emoji === secondCard.dataset.emoji) {
            score += 10;
            matchedPairs++;

            document.getElementById("score").innerText = score;

            if (matchedPairs === totalPairs) {
                clearInterval(timerInterval);
                document.getElementById("gameOver").innerText =
                    "🎉 Game Over! Completed in " + time + " seconds";
            }

            firstCard = secondCard = null;
            lockBoard = false;
        } else {
            setTimeout(() => {
                firstCard.innerText = "?";
                secondCard.innerText = "?";
                firstCard.classList.remove("flipped");
                secondCard.classList.remove("flipped");
                firstCard = secondCard = null;
                lockBoard = false;
            }, 800);
        }
    }
}

function restartGame() {
    setupGame();
}

// Start game on load
window.onload = setupGame;
