const form = document.getElementById("form-dk");
const hoTen = document.getElementById("ho-ten");
const email = document.getElementById("email");
const matKhau = document.getElementById("mat-khau");
const xacNhan = document.getElementById("xac-nhan");
const thongBaoChung = document.getElementById("thong-bao-chung");

const quyTac = [
    {
        oNhap: hoTen,
        thongBao: document.getElementById("tb-ho-ten"),
        kiemTra(giaTri) {
            const ten = giaTri.trim();

            if (!ten) {
                return "Vui lòng nhập họ và tên.";
            }

            return ten.length < 2 ? "Họ và tên phải có ít nhất 2 ký tự." : "";
        }
    },
    {
        oNhap: email,
        thongBao: document.getElementById("tb-email"),
        kiemTra(giaTri) {
            const diaChi = giaTri.trim();
            const mauEmail = /^[^\s@]+@[^\s@.]+(?:\.[^\s@.]+)+$/;

            if (!diaChi) {
                return "Vui lòng nhập email.";
            }

            return mauEmail.test(diaChi)
                ? ""
                : "Email không hợp lệ, ví dụ an.nv@tlu.edu.vn.";
        }
    },
    {
        oNhap: matKhau,
        thongBao: document.getElementById("tb-mat-khau"),
        kiemTra(giaTri) {
            return giaTri.length < 6 ? "Mật khẩu phải có ít nhất 6 ký tự." : "";
        }
    },
    {
        oNhap: xacNhan,
        thongBao: document.getElementById("tb-xac-nhan"),
        kiemTra(giaTri) {
            if (!giaTri) {
                return "Vui lòng xác nhận mật khẩu.";
            }

            return giaTri !== matKhau.value ? "Mật khẩu xác nhận không khớp." : "";
        }
    }
];

function kiemTraTruong(truong) {
    const loi = truong.kiemTra(truong.oNhap.value);
    const hopLe = loi === "";
    const trangThai = hopLe ? "ok" : "loi";

    truong.oNhap.classList.remove("ok", "loi");
    truong.oNhap.classList.add(trangThai);

    /* aria-invalid giúp trình đọc màn hình nhận biết ô đang có lỗi. */
    truong.oNhap.setAttribute("aria-invalid", String(!hopLe));

    truong.thongBao.className = "tb " + trangThai;
    truong.thongBao.textContent = hopLe ? "✓ Hợp lệ" : "✗ " + loi;

    return hopLe;
}

/* Chỉ kiểm tra khi người dùng nhập hoặc bấm Đăng ký. */
for (const truong of quyTac) {
    truong.oNhap.addEventListener("input", function () {
        thongBaoChung.textContent = "";
        kiemTraTruong(truong);

        /* Kiểm tra lại ô xác nhận nếu đã được kiểm tra trước đó. */
        if (truong.oNhap === matKhau && xacNhan.hasAttribute("aria-invalid")) {
            const truongXacNhan = quyTac.find(muc => muc.oNhap === xacNhan);
            kiemTraTruong(truongXacNhan);
        }
    });
}

form.addEventListener("submit", function (suKien) {
    suKien.preventDefault();

    /* Kiểm tra cả bốn ô để hiển thị mọi lỗi sau một lần bấm. */
    const cacTruongLoi = quyTac.filter(truong => !kiemTraTruong(truong));

    if (cacTruongLoi.length > 0) {
        thongBaoChung.textContent = "";
        cacTruongLoi[0].oNhap.focus();
        return;
    }

    thongBaoChung.textContent = "✓ Tất cả thông tin đều hợp lệ.";
});