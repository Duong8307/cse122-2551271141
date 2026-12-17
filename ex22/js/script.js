const themeButton = document.querySelector("#theme-toggle");
const statusMessage = document.querySelector("#theme-status");

themeButton.addEventListener("click", () => {
  const darkMode = document.documentElement.classList.toggle("dark");
  document.documentElement.classList.toggle("light", !darkMode);
  themeButton.setAttribute("aria-pressed", String(darkMode));
  themeButton.setAttribute(
    "aria-label",
    darkMode ? "Chuyển sang chế độ sáng" : "Chuyển sang chế độ tối"
  );
  statusMessage.textContent = darkMode
    ? "Đây là giao diện ở chế độ TỐI (đang bật)."
    : "Đây là giao diện ở chế độ SÁNG (đang bật).";
});
