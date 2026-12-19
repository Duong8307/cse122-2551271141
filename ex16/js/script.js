const congViec = [
    { ten: "Đọc chương HTML5 cơ bản", done: false },
    { ten: "Làm bài tập CSS Grid", done: false },
    { ten: "Quay video OBS nộp bài", done: false }
];

const thanhNhap = document.getElementById("thanh-nhap");
const oNhap = document.getElementById("viec-moi");
const danhSach = document.getElementById("danh-sach");
const chanTrang = document.getElementById("chan-trang");
const mauCongViec = document.getElementById("mau-cong-viec");

function capNhatSoDem() {
    const soViecConLai = congViec.filter(viec => !viec.done).length;
    chanTrang.textContent = `Còn ${soViecConLai} việc chưa hoàn thành`;
}

function hienThiCongViec(viec) {
    const dong = mauCongViec.content.firstElementChild.cloneNode(true);
    const oKiem = dong.querySelector(".o-kiem");
    const tenViec = dong.querySelector(".ten-viec");
    const nutXoa = dong.querySelector(".nut-xoa");

    tenViec.textContent = viec.ten;
    nutXoa.setAttribute("aria-label", `Xoá công việc: ${viec.ten}`);
    oKiem.checked = viec.done;
    dong.classList.toggle("done", viec.done);

    oKiem.addEventListener("change", function () {
        viec.done = oKiem.checked;
        dong.classList.toggle("done", viec.done);
        capNhatSoDem();
    });

    nutXoa.addEventListener("click", function () {
        const viTri = congViec.indexOf(viec);
        congViec.splice(viTri, 1);
        dong.remove();
        capNhatSoDem();
        oNhap.focus();
    });

    danhSach.append(dong);
}

thanhNhap.addEventListener("submit", function (suKien) {
    suKien.preventDefault();

    const ten = oNhap.value.trim();

    if (!ten) {
        oNhap.value = "";
        oNhap.focus();
        return;
    }

    const viecMoi = { ten, done: false };
    congViec.push(viecMoi);

    hienThiCongViec(viecMoi);
    capNhatSoDem();

    oNhap.value = "";
    oNhap.focus();
});

congViec.forEach(hienThiCongViec);
capNhatSoDem();