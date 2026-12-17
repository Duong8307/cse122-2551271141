const form = document.querySelector("#task-form");
const input = document.querySelector("#task-input");
const list = document.querySelector("#task-list");
const remaining = document.querySelector("#remaining-count");

function updateCount() {
  const count = list.querySelectorAll("li:not(.completed)").length;
  remaining.textContent = `Còn ${count} việc chưa hoàn thành`;
}

function addTask(text, completed = false) {
  const item = document.createElement("li");
  const toggle = document.createElement("button");
  const label = document.createElement("span");
  const remove = document.createElement("button");

  item.classList.toggle("completed", completed);
  toggle.type = "button";
  toggle.className = "toggle-btn";
  toggle.setAttribute("aria-pressed", String(completed));
  label.className = "task-text";
  label.textContent = text;
  remove.type = "button";
  remove.className = "delete-btn";
  remove.textContent = "Xoá";
  remove.setAttribute("aria-label", `Xoá việc: ${text}`);

  const setState = (done) => {
    item.classList.toggle("completed", done);
    toggle.setAttribute("aria-pressed", String(done));
    toggle.setAttribute(
      "aria-label",
      done ? `Đánh dấu chưa xong: ${text}` : `Đánh dấu hoàn thành: ${text}`
    );
    updateCount();
  };

  const toggleState = () => setState(!item.classList.contains("completed"));
  toggle.addEventListener("click", toggleState);
  label.addEventListener("click", toggleState);
  remove.addEventListener("click", () => {
    item.remove();
    updateCount();
  });

  setState(completed);
  item.append(toggle, label, remove);
  list.append(item);
  updateCount();
}

form.addEventListener("submit", (event) => {
  event.preventDefault();
  const text = input.value.trim();
  if (!text) {
    input.focus();
    return;
  }
  addTask(text);
  input.value = "";
  input.focus();
});

addTask("Đọc chương HTML5 cơ bản", true);
addTask("Làm bài tập CSS Grid");
addTask("Quay video OBS nộp bài");
