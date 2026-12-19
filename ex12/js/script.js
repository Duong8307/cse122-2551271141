const form = document.querySelector("#form-lich");
const nhapNgay = document.querySelector("#nhap-ngay");
const nhapThang = document.querySelector("#nhap-thang");
const nhapNam = document.querySelector("#nhap-nam");
const loi = document.querySelector("#loi");
const loiChao = document.querySelector("#loi-chao");

const cacThu = [
    "Chủ nhật", "Thứ hai", "Thứ ba", "Thứ tư",
    "Thứ năm", "Thứ sáu", "Thứ bảy"
]; // getUTCDay() trả về 0 cho Chủ nhật

let ngayHeThongHienTai = "";

const hienThiLich = () => {
    const ngay = nhapNgay.valueAsNumber;
    const thang = nhapThang.valueAsNumber;
    const nam = nhapNam.valueAsNumber;
    const ngayTraCuu = new Date(0); // 01/01/1970 00:00:00 UTC
    ngayTraCuu.setUTCFullYear(nam, thang - 1, ngay);

    if (
        ngayTraCuu.getUTCDate() !== ngay ||
        ngayTraCuu.getUTCMonth() !== thang - 1 ||
        ngayTraCuu.getUTCFullYear() !== nam
    ) {
        loi.textContent = "Ngày này không tồn tại trong tháng đã nhập.";
        nhapNgay.setAttribute("aria-invalid", "true");
        nhapNgay.focus();
        return;
    }

    document.querySelector("#ket-qua .nam").textContent = nam;
    document.querySelector("#ket-qua .thang").textContent = `Tháng ${thang}`;
    document.querySelector("#ket-qua .ngay").textContent = ngay;
    document.querySelector("#ket-qua .thu").textContent = cacThu[ngayTraCuu.getUTCDay()];
};

const capNhatLoiChao = () => {
    const gio = new Date().getHours();
    let cauChao;

    if (gio < 12) {
        cauChao = "Chào buổi sáng!";
    } else if (gio < 18) {
        cauChao = "Chào buổi chiều!";
    } else {
        cauChao = "Chào buổi tối!";
    }

    if (loiChao.textContent !== cauChao) {
        loiChao.textContent = cauChao;
    }
};

const capNhatNgayTheoMayTinh = () => {
    const homNay = new Date();
    const maNgay = `${homNay.getFullYear()}-${homNay.getMonth()}-${homNay.getDate()}`;

    if (maNgay !== ngayHeThongHienTai) {
        ngayHeThongHienTai = maNgay;
        nhapNgay.value = homNay.getDate();
        nhapThang.value = homNay.getMonth() + 1;
        nhapNam.value = homNay.getFullYear();
        hienThiLich();
    }
};

capNhatNgayTheoMayTinh();
capNhatLoiChao();
setInterval(capNhatLoiChao, 1000);
setInterval(capNhatNgayTheoMayTinh, 60000);

form.addEventListener("input", () => {
    loi.textContent = "";
    nhapNgay.removeAttribute("aria-invalid");
});

form.addEventListener("submit", (suKien) => {
    suKien.preventDefault();
    hienThiLich();
    capNhatLoiChao();
});
