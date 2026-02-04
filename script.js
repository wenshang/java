const symbols = ["🍒", "🍋", "🍇", "🔔", "⭐", "7️⃣"];

const creditsEl = document.getElementById("credits");
const betEl = document.getElementById("bet");
const lastWinEl = document.getElementById("last-win");
const messageEl = document.getElementById("message");
const reels = [
  document.getElementById("reel-1"),
  document.getElementById("reel-2"),
  document.getElementById("reel-3"),
];
const spinButton = document.getElementById("spin");
const betDown = document.getElementById("bet-down");
const betUp = document.getElementById("bet-up");

let credits = 100;
let bet = 10;
let lastWin = 0;
let isSpinning = false;

const payoutTable = {
  "⭐": 8,
  "🔔": 6,
  "🍇": 5,
  "🍋": 4,
  "🍒": 3,
};

const updateDisplay = () => {
  creditsEl.textContent = credits;
  betEl.textContent = bet;
  lastWinEl.textContent = lastWin;
  betDown.disabled = bet <= 5;
  betUp.disabled = bet >= 50;
  spinButton.disabled = credits < bet || isSpinning;
};

const pickSymbol = () => symbols[Math.floor(Math.random() * symbols.length)];

const calculateWin = (result) => {
  const [a, b, c] = result;
  if (a === b && b === c) {
    return bet * (payoutTable[a] || 10);
  }
  if (a === b || a === c || b === c) {
    return bet * 2;
  }
  return 0;
};

const setMessage = (text) => {
  messageEl.textContent = text;
};

const spinReels = async () => {
  if (isSpinning || credits < bet) {
    setMessage("Not enough credits. Adjust your bet.");
    return;
  }

  isSpinning = true;
  credits -= bet;
  lastWin = 0;
  updateDisplay();
  setMessage("Spinning...");

  for (let i = 0; i < reels.length; i += 1) {
    reels[i].classList.add("is-spinning");
  }

  const result = reels.map(() => pickSymbol());

  for (let i = 0; i < reels.length; i += 1) {
    await new Promise((resolve) => setTimeout(resolve, 250));
    reels[i].textContent = result[i];
  }

  const winAmount = calculateWin(result);
  lastWin = winAmount;
  credits += winAmount;

  if (winAmount > 0) {
    setMessage(`Nice! You won ${winAmount} credits.`);
  } else {
    setMessage("No win this time. Spin again!");
  }

  for (let i = 0; i < reels.length; i += 1) {
    reels[i].classList.remove("is-spinning");
  }

  isSpinning = false;
  updateDisplay();
};

betDown.addEventListener("click", () => {
  bet = Math.max(5, bet - 5);
  updateDisplay();
});

betUp.addEventListener("click", () => {
  bet = Math.min(50, bet + 5);
  updateDisplay();
});

spinButton.addEventListener("click", spinReels);

updateDisplay();
