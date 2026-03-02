const playDivs = document.querySelectorAll(".play-box");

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

// X and O on click logic

let clicks = 2;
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
let xVictory = 0;
let oVictory = 0;

playDivs.forEach((div) => {
  div.addEventListener("click", () => {
    if (!div.classList.contains("selectedWindow")) {
      if (clicks % 2 === 0) {
        div.innerHTML = `<img src="./assets/icon-x.svg" alt="" />`;
        clicks++;
        div.classList.add("selectedWindow");
        xArray.push(div.id);
        for (let i = 0; i < winCondition.length; i++) {
          if (
            xArray.includes(winCondition[i][0]) &&
            xArray.includes(winCondition[i][1]) &&
            xArray.includes(winCondition[i][2])
          ) {
            xVictory++;
            document.querySelector(".Xscore").textContent = xVictory;
            break;
          }
        }
      } else {
        div.innerHTML = `<img src="./assets/icon-o.svg" alt="">`;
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
            break;
          }
        }
      }
    }
  });
});
