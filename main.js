let homeScore = document.getElementById("home-score");
let guestScore = document.getElementById("guest-score");
let btn1Home = document.getElementById("btn-1");
let btn2Home = document.getElementById("btn-2");
let btn3Home = document.getElementById("btn-3");
let btn1Guest = document.getElementById("btn-1-guest");
let btn2Guest = document.getElementById("btn-2-guest");
let btn3Guest = document.getElementById("btn-3-guest");
let homeBoard = document.getElementById("home-board");
let guestBoard = document.getElementById("guest-board");
let resetBtn = document.getElementById("reset-btn");

let homeCount = 0;
let guestCount = 0;


btn1Home.addEventListener("click", () => {
  increaseHomeScore(1)
  leadingLogic(homeCount, guestCount);
})
btn2Home.addEventListener("click", () => {
  increaseHomeScore(2)
  leadingLogic(homeCount, guestCount);
})
btn3Home.addEventListener("click", () => {
  increaseHomeScore(3)
  leadingLogic(homeCount, guestCount);
})

btn1Guest.addEventListener("click", () => {
  increaseGuestScore(1)
  leadingLogic(homeCount, guestCount);
})
btn2Guest.addEventListener("click", () => {
  increaseGuestScore(2)
  leadingLogic(homeCount, guestCount);
})
btn3Guest.addEventListener("click", () => {
  increaseGuestScore(3)
  leadingLogic(homeCount, guestCount);
})
resetBtn.addEventListener("click", () => {
  homeCount = 0;
  homeScore.textContent = homeCount;
  guestCount = 0;
  guestScore.textContent = guestCount;
  leadingLogic(homeCount, guestCount)
})

function leadingLogic(homeCount, guestCount) {
  if (homeCount > guestCount) {
    guestBoard.classList.remove("leading");
    homeBoard.classList.add("leading");
  } else if (guestCount > homeCount) {
    homeBoard.classList.remove("leading");
    guestBoard.classList.add("leading");
  } else {
    homeBoard.classList.remove("leading");
    guestBoard.classList.remove("leading");
  }
}

function increaseHomeScore(increment,) {
  homeCount += increment;
  homeScore.textContent = homeCount;
  console.log(homeScore.textContent);
}
function increaseGuestScore(increment,) {
  guestCount += increment;
  guestScore.textContent = guestCount;
  console.log(guestScore.textContent);
}



