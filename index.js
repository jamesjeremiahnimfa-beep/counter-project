let counter = 0;

const counterLabel = document.getElementById("counter");
const increaseButton = document.getElementById("I1");
const resetButton = document.getElementById("R1");
const decreaseButton = document.getElementById("D1");

function updateCounter() {
  counterLabel.textContent = counter;
}

increaseButton.addEventListener("click", function () {
  counter++;
  updateCounter();
});

resetButton.addEventListener("click", function () {
  counter = 0;
  updateCounter();
});

decreaseButton.addEventListener("click", function () {
  counter--;
  updateCounter();
});
