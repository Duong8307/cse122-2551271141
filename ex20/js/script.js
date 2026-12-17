const image = document.querySelector("#rose-image");
const buttons = document.querySelector("#effect-controls");

buttons.addEventListener("click", (event) => {
  const button = event.target.closest("button[data-effect]");
  if (!button) return;
  image.className = `effect-${button.dataset.effect}`;
  buttons.querySelector(".active")?.classList.remove("active");
  button.classList.add("active");
});
