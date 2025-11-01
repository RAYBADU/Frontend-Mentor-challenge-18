const firstCard = document.getElementById("first-card");
const secondCard = document.getElementById("second-card");
const nextBTn = document.getElementById("next-btn");
const secondPrevBtn = document.getElementById("second-prev-btn");

nextBTn.addEventListener("click", () => {
  firstCard.classList.add("hidden");
  secondCard.classList.remove("hidden");
});
secondPrevBtn.addEventListener("click", () => {
  firstCard.classList.remove("hidden");
  secondCard.classList.add("hidden");
});
