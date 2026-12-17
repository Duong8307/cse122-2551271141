const clubForm = document.querySelector("#club-form");
const statusMessage = document.querySelector("#form-status");

clubForm.addEventListener("submit", (event) => {
  event.preventDefault();
  statusMessage.textContent = "Đăng ký thành công! Cảm ơn bạn đã tham gia CLB.";
});

clubForm.addEventListener("reset", () => {
  statusMessage.textContent = "";
});
