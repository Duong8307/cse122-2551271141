const clockDisplay = document.querySelector("#clock-digits");
const greetingDisplay = document.querySelector("#clock-greeting");

function createDigitImage(value, label) {
  const image = document.createElement("img");
  image.src = `images/${String(value).padStart(2, "0")}.gif`;
  image.alt = label;
  return image;
}

function renderClock() {
  const now = new Date();
  const timeParts = [now.getHours(), now.getMinutes(), now.getSeconds()].map((value) =>
    String(value).padStart(2, "0")
  );

  clockDisplay.replaceChildren();
  timeParts.forEach((part, index) => {
    for (const digit of part) {
      clockDisplay.append(createDigitImage(digit, digit));
    }
    if (index < timeParts.length - 1) {
      const colon = document.createElement("img");
      colon.src = "images/haicham.gif";
      colon.alt = ":";
      clockDisplay.append(colon);
    }
  });

  const hour = now.getHours();
  greetingDisplay.textContent =
    hour < 12 ? "Chào buổi sáng!" : hour < 18 ? "Chào buổi chiều!" : "Chào buổi tối!";
}

renderClock();
window.setInterval(renderClock, 1000);
