const banPhim = document.getElementById("ban-phim");
const dongPhepTinh = document.getElementById("phep-tinh");
const dongKetQua = document.getElementById("ket-qua");

let bieuThuc = "";
let vuaTinh = false;

const hienThiPhepTinh = () => {
    dongPhepTinh.textContent = bieuThuc
        .replaceAll("*", " × ")
        .replaceAll("/", " ÷ ")
        .replaceAll("+", " + ")
        .replaceAll("-", " − ");
};

const tinhGiaTri = (chuoi) => {
    const cacPhan = chuoi.match(
        /(?:\d+\.?\d*|\.\d+)(?:e[+-]?\d+)?|[+\-*/%()]/g
    ) || [];

    if (!chuoi || cacPhan.join("") !== chuoi) {
        throw new Error("Phép tính không hợp lệ");
    }

    let viTri = 0;

    const nhanPhan = (phan) => {
        if (cacPhan[viTri] !== phan) {
            return false;
        }

        viTri++;
        return true;
    };

    const docSoHoacNgoac = () => {
        let giaTri;

        if (nhanPhan("(")) {
            giaTri = docCongTru();

            if (!nhanPhan(")")) {
                throw new Error("Thiếu dấu đóng ngoặc");
            }
        } else {
            const phan = cacPhan[viTri];

            if (phan === undefined || !/^[\d.]/.test(phan)) {
                throw new Error("Thiếu số");
            }

            giaTri = Number(phan);
            viTri++;
        }

        while (nhanPhan("%")) {
            giaTri /= 100;
        }

        return giaTri;
    };

    const docSoCoDau = () => {
        if (nhanPhan("-")) {
            return -docSoCoDau();
        }

        if (nhanPhan("+")) {
            return docSoCoDau();
        }

        return docSoHoacNgoac();
    };

    const docNhanChia = () => {
        let giaTri = docSoCoDau();

        while (cacPhan[viTri] === "*" || cacPhan[viTri] === "/") {
            const phepTinh = cacPhan[viTri++];
            const soBenPhai = docSoCoDau();

            if (phepTinh === "*") {
                giaTri *= soBenPhai;
            } else {
                if (soBenPhai === 0) {
                    throw new Error("Không thể chia cho 0");
                }

                giaTri /= soBenPhai;
            }
        }

        return giaTri;
    };

    const docCongTru = () => {
        let giaTri = docNhanChia();

        while (cacPhan[viTri] === "+" || cacPhan[viTri] === "-") {
            const phepTinh = cacPhan[viTri++];
            const soBenPhai = docNhanChia();

            if (phepTinh === "+") {
                giaTri += soBenPhai;
            } else {
                giaTri -= soBenPhai;
            }
        }

        return giaTri;
    };

    const ketQua = docCongTru();

    if (viTri !== cacPhan.length || !Number.isFinite(ketQua)) {
        throw new Error("Phép tính không hợp lệ");
    }

    return ketQua;
};

const themNgoac = () => {
    const soNgoacMo = (bieuThuc.match(/\(/g) || []).length;
    const soNgoacDong = (bieuThuc.match(/\)/g) || []).length;
    const daCoToanHang = /[\d.%)]$/.test(bieuThuc);

    if (daCoToanHang && soNgoacMo > soNgoacDong) {
        bieuThuc += ")";
    } else if (daCoToanHang) {
        bieuThuc += "*(";
    } else {
        bieuThuc += "(";
    }
};

const xuLyPhim = (phim) => {
    if (phim === "C") {
        bieuThuc = "";
        vuaTinh = false;
        dongKetQua.textContent = "0";
        hienThiPhepTinh();
        return;
    }

    if (phim === "=") {
        if (!bieuThuc) {
            return;
        }

        try {
            const giaTri = tinhGiaTri(bieuThuc);
            bieuThuc = String(Number(giaTri.toPrecision(12)));
            dongKetQua.textContent = bieuThuc;
            hienThiPhepTinh();
        } catch (loi) {
            dongKetQua.textContent = loi.message;
            bieuThuc = "";
            hienThiPhepTinh();
        }

        vuaTinh = true;
        return;
    }

    if (vuaTinh) {
        if (/^[\d.]$/.test(phim) || phim === "()") {
            bieuThuc = "";
        }

        dongKetQua.textContent = "0";
        vuaTinh = false;
    }

    if (phim === "()") {
        themNgoac();
    } else {
        bieuThuc += phim;
    }

    hienThiPhepTinh();
};

banPhim.addEventListener("click", (suKien) => {
    const nut = suKien.target.closest("button[data-phim]");
    if (!nut) {
        return;
    }

    xuLyPhim(nut.dataset.phim);
});

document.addEventListener("keydown", (suKien) => {
    const { key } = suKien;

    if (/^[\d.+\-*/%]$/.test(key)) {
        xuLyPhim(key);
    } else if (key === "(" || key === ")") {
        xuLyPhim("()");
    } else if (key === "Enter" || key === "=") {
        suKien.preventDefault();
        xuLyPhim("=");
    } else if (key === "Escape" || key === "c" || key === "C") {
        xuLyPhim("C");
    }
});
