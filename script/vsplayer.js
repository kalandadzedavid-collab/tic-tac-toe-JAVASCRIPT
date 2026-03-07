const playDivs = document.querySelectorAll(".play-box");
const gameOverModal = document.querySelector(".gameOverModal");
const whoWonSpan = document.querySelector(".whoWon");
const turnIcons = document.querySelectorAll(".turnIcons");
const xModalWin = document.querySelector(".XwinFinal");
const oModalWin = document.querySelector(".OwinFinal");
const drawModal = document.querySelector(".tiedFinal");

// selected side from prev page

let selectedSide = localStorage.getItem("selected-side");
console.log(selectedSide);

// score sides

if (selectedSide === "x") {
  document.querySelector(".Xplayer").textContent = "P1";
  document.querySelector(".Oplayer").textContent = "P2";
} else {
  document.querySelector(".Xplayer").textContent = "P2";
  document.querySelector(".Oplayer").textContent = "P1";
}

const drawScore = document.querySelector(".draws");

// X and O on click logic

let clicks = 0;
let xArray = [];
let oArray = [];
let winCondition = [
  ["1", "2", "3"],
  ["4", "5", "6"],
  ["7", "8", "9"],
  ["1", "4", "7"],
  ["2", "5", "8"],
  ["3", "6", "9"],
  ["1", "5", "9"],
  ["3", "5", "7"],
];

const xDoubleWins = [
  ["1", "2", "3", "4", "7"],
  ["1", "2", "3", "5", "8"],
  ["1", "2", "3", "6", "9"],
  ["1", "2", "3", "5", "9"],
  ["1", "2", "3", "5", "7"],

  ["1", "4", "5", "6", "7"],
  ["2", "4", "5", "6", "8"],
  ["3", "4", "5", "6", "9"],
  ["1", "4", "5", "6", "9"],
  ["3", "4", "5", "6", "7"],

  ["1", "4", "7", "8", "9"],
  ["2", "5", "7", "8", "9"],
  ["3", "6", "7", "8", "9"],
  ["1", "5", "7", "8", "9"],
  ["3", "5", "7", "8", "9"],

  ["1", "4", "5", "7", "9"],
  ["1", "3", "4", "5", "7"],

  ["1", "2", "5", "8", "9"],
  ["2", "3", "5", "7", "8"],

  ["1", "3", "5", "6", "9"],
  ["3", "5", "6", "7", "9"],

  ["1", "3", "5", "7", "9"],
];

let xVictory = 0;
let oVictory = 0;
let draws = 0;

playDivs.forEach((div) => {
  div.addEventListener("click", () => {
    turnIcons.forEach((icon) => {
      icon.classList.toggle("hidden");
    });

    if (!div.classList.contains("selectedWindow")) {
      if (clicks % 2 === 0) {
        div.innerHTML = `<img class="put-symbol-img" src="./assets/icon-x.svg" alt="" />`;
        clicks++;
        div.classList.add("selectedWindow");
        xArray.push(div.id);
        let xWon = false;
        for (let i = 0; i < winCondition.length; i++) {
          if (
            xArray.includes(winCondition[i][0]) &&
            xArray.includes(winCondition[i][1]) &&
            xArray.includes(winCondition[i][2])
          ) {
            xVictory++;
            document.querySelector(".Xscore").textContent = xVictory;
            gameOverModal.classList.remove("hidden");

            if (selectedSide === "x") {
              whoWonSpan.textContent = 1;
            } else {
              whoWonSpan.textContent = 2;
            }

            xModalWin.classList.remove("hidden");
            drawModal.classList.add("hidden");
            xWon = true;
            break;
          }
        }

        if (!xWon && clicks === 9) {
          let xDoubleWinFound = false;
          for (let i = 0; i < xDoubleWins.length; i++) {
            if (
              xArray.includes(xDoubleWins[i][0]) &&
              xArray.includes(xDoubleWins[i][1]) &&
              xArray.includes(xDoubleWins[i][2]) &&
              xArray.includes(xDoubleWins[i][3]) &&
              xArray.includes(xDoubleWins[i][4])
            ) {
              xVictory++;
              document.querySelector(".Xscore").textContent = xVictory;
              gameOverModal.classList.remove("hidden");
              drawModal.classList.add("hidden");
              if (selectedSide === "x") {
                whoWonSpan.textContent = 1;
              } else {
                whoWonSpan.textContent = 2;
              }

              xModalWin.classList.remove("hidden");
              xDoubleWinFound = true;
              break;
            }
          }

          if (!xDoubleWinFound) {
            draws++;
            drawScore.textContent = draws;
            gameOverModal.classList.remove("hidden");
            drawModal.classList.remove("hidden");
          }
        }
      } else {
        div.innerHTML = `<img class="put-symbol-img" src="./assets/icon-o.svg" alt="">`;
        clicks++;
        div.classList.add("selectedWindow");
        oArray.push(div.id);
        console.log(oArray);

        for (let i = 0; i < winCondition.length; i++) {
          if (
            oArray.includes(winCondition[i][0]) &&
            oArray.includes(winCondition[i][1]) &&
            oArray.includes(winCondition[i][2])
          ) {
            oVictory++;
            document.querySelector(".Oscore").textContent = oVictory;
            gameOverModal.classList.remove("hidden");

            if (selectedSide === "o") {
              whoWonSpan.textContent = 1;
            } else {
              whoWonSpan.textContent = 2;
            }
            oModalWin.classList.remove("hidden");
            break;
          }
        }
      }
    }

    console.log(clicks);
  });
});

const resetButton = document.querySelector(".resetGame");

resetButton.addEventListener("click", () => {
  resetGame();
});

const nextRoundBtn = document.querySelector(".nextround");
const quitBtn = document.querySelector(".quitBtn");

nextRoundBtn.addEventListener("click", () => {
  resetGame();
  gameOverModal.classList.add("hidden");
});

quitBtn.addEventListener("click", () => {
  window.location.href = "./index.html";
});

function resetGame() {
  document.querySelectorAll(".put-symbol-img").forEach((i) => {
    i.remove();
  });

  let playedBoxes = document.querySelectorAll(".selectedWindow");
  playedBoxes.forEach((i) => {
    i.classList.remove("selectedWindow");
  });

  xArray = [];
  oArray = [];
  clicks = 0;

  turnIcons.forEach((icon) => {
    if (icon.classList.contains("x")) {
      icon.classList.remove("hidden");
    } else {
      icon.classList.add("hidden");
    }
  });

  xModalWin.classList.add("hidden");
  oModalWin.classList.add("hidden");
  drawModal.classList.add("hidden");
}

const mainMenuBtn = document.querySelector(".icons");
mainMenuBtn.addEventListener("click", () => {
  window.location.href = "./index.html";
});
