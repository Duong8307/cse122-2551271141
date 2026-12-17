const calendarForm = document.querySelector("#calendar-form");
const dayInput = document.querySelector("#day-input");
const monthInput = document.querySelector("#month-input");
const yearInput = document.querySelector("#year-input");

const yearDisplay = document.querySelector("#calendar-year");
const monthDisplay = document.querySelector("#calendar-month");
const dayDisplay = document.querySelector("#calendar-day");
const weekdayDisplay = document.querySelector("#calendar-weekday");
const greetingDisplay = document.querySelector("#calendar-greeting");
const errorDisplay = document.querySelector("#calendar-error");

const weekdayNames = [
  "Chủ nhật",
  "Thứ hai",
  "Thứ ba",
  "Thứ tư",
  "Thứ năm",
  "Thứ sáu",
  "Thứ bảy"
];

function getGreetingByHour(hour) {
  if (hour < 12) return "Chào buổi sáng!";
  if (hour < 18) return "Chào buổi chiều!";
  return "Chào buổi tối!";
}

function renderCalendar(day, month, year) {
  const dateObj = new Date(year, month - 1, day);
  const isValid =
    dateObj.getFullYear() === year &&
    dateObj.getMonth() === month - 1 &&
    dateObj.getDate() === day;

  if (!isValid) {
    errorDisplay.textContent = "Ngày, tháng, năm không hợp lệ. Vui lòng kiểm tra lại.";
    return;
  }

  errorDisplay.textContent = "";
  yearDisplay.textContent = String(year);
  monthDisplay.textContent = `Tháng ${month}`;
  dayDisplay.textContent = String(day);
  weekdayDisplay.textContent = weekdayNames[dateObj.getDay()];
  greetingDisplay.textContent = getGreetingByHour(new Date().getHours());
}

calendarForm.addEventListener("submit", (event) => {
  event.preventDefault();
  const day = Number.parseInt(dayInput.value, 10);
  const month = Number.parseInt(monthInput.value, 10);
  const year = Number.parseInt(yearInput.value, 10);
  renderCalendar(day, month, year);
});

const today = new Date();
dayInput.value = String(today.getDate());
monthInput.value = String(today.getMonth() + 1);
yearInput.value = String(today.getFullYear());
renderCalendar(today.getDate(), today.getMonth() + 1, today.getFullYear());
