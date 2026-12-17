const students = [
  ["2251060001", "Nguyễn Văn An", "67CNTT1", 8.5, "Đạt"],
  ["2251060002", "Trần Thị Bình", "67CNTT1", 7.0, "Đạt"],
  ["2251060003", "Lê Minh Cường", "67CNTT2", 5.5, "Thi lại"],
  ["2251060004", "Phạm Thu Dung", "67KTPM1", 9.0, "Đạt"],
  ["2251060005", "Hoàng Gia Hân", "67KTPM1", 6.5, "Đạt"],
  ["2251060006", "Nguyễn Hải", "67CNTT1", 8.0, "Đạt"],
  ["2251060007", "Trần Khánh", "67CNTT2", 7.5, "Đạt"],
  ["2251060008", "Lê Minh", "67KTPM1", 6.0, "Đạt"],
  ["2251060009", "Phạm Ngọc", "67CNTT1", 4.5, "Thi lại"],
  ["2251060010", "Hoàng Phúc", "67CNTT2", 8.5, "Đạt"],
  ["2251060011", "Vũ Quỳnh", "67KTPM1", 7.0, "Đạt"],
  ["2251060012", "Đỗ Sơn", "67CNTT1", 5.0, "Thi lại"],
  ["2251060013", "Bùi Thu", "67CNTT2", 9.0, "Đạt"],
  ["2251060014", "Đặng Uyên", "67KTPM1", 6.5, "Đạt"],
  ["2251060015", "Mai Việt", "67CNTT1", 8.0, "Đạt"]
];
const pageSize = 5;
const pageCount = Math.ceil(students.length / pageSize);
const tableBody = document.querySelector("#student-table-body");
const pagination = document.querySelector("#pagination-controls");
const pageInfo = document.querySelector("#page-status");
const totalBadge = document.querySelector("#student-total");
let currentPage = 1;

if (totalBadge) {
  totalBadge.textContent = `Tổng: ${students.length}`;
}

function renderPage(page) {
  currentPage = page;
  const firstIndex = (page - 1) * pageSize;
  const visibleStudents = students.slice(firstIndex, firstIndex + pageSize);
  tableBody.replaceChildren(
    ...visibleStudents.map(([id, name, className, score, status], index) => {
      const row = document.createElement("tr");
      const number = document.createElement("td");
      number.textContent = String(firstIndex + index + 1);
      row.append(number);

      [id, name, className, score.toFixed(1)].forEach((value, colIndex) => {
        const cell = document.createElement("td");
        cell.textContent = value;
        if (colIndex === 3) cell.className = "text-center";
        row.append(cell);
      });

      const statusCell = document.createElement("td");
      const badge = document.createElement("span");
      badge.className = `badge ${status === "Đạt" ? "text-bg-success" : "text-bg-warning"}`;
      badge.textContent = status;
      statusCell.append(badge);
      row.append(statusCell);
      return row;
    })
  );

  pagination.replaceChildren();
  addPageButton("«", Math.max(1, currentPage - 1), currentPage === 1, "Trang trước");
  for (let pageNumber = 1; pageNumber <= pageCount; pageNumber += 1) {
    addPageButton(
      String(pageNumber),
      pageNumber,
      false,
      `Trang ${pageNumber}`,
      pageNumber === currentPage
    );
  }
  addPageButton("»", Math.min(pageCount, currentPage + 1), currentPage === pageCount, "Trang tiếp");
  pageInfo.textContent = `Trang ${currentPage} / ${pageCount}`;
}

function addPageButton(label, page, disabled, accessibleName, active = false) {
  const item = document.createElement("li");
  item.className = `page-item${active ? " active" : ""}${disabled ? " disabled" : ""}`;
  const button = document.createElement("button");
  button.type = "button";
  button.className = "page-link";
  button.textContent = label;
  button.setAttribute("aria-label", accessibleName);
  button.disabled = disabled;
  if (active) button.setAttribute("aria-current", "page");
  button.addEventListener("click", () => renderPage(page));
  item.append(button);
  pagination.append(item);
}

renderPage(1);
