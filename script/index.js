const x = document.querySelector("#X");
const o = document.querySelector("#O");
const selectedSideBckg = document.querySelector(".chosen-side");
const vsPlayer = document.querySelector(".button2")

let selected = "x";

x.addEventListener("click", () => {
  selectedSideBckg.classList.remove("positionO");
  selectedSideBckg.classList.add("positionX");
  selected = "x";
  console.log(selected);
});

o.addEventListener("click", () => {
  selectedSideBckg.classList.remove("positionX");
  selectedSideBckg.classList.add("positionO");
  selected = "o";
  console.log(selected);
});



vsPlayer.addEventListener("click", () => {
    localStorage.setItem("selected-side", selected)
    window.location.href = "./vsplayer.html"
})
