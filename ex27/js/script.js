const detailModal = document.querySelector("#detail-modal");

detailModal.addEventListener("show.bs.modal", (event) => {
  const trigger = event.relatedTarget;
  if (!(trigger instanceof HTMLElement)) return;
  detailModal.querySelector("#modal-title").textContent = trigger.dataset.title || "Chi tiết điểm đến";
  detailModal.querySelector("#modal-description").textContent = trigger.dataset.description || "";
});
