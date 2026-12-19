const dongHo = document.getElementById("dong-ho");
const loiChao = document.getElementById("loi-chao");
const gioChuc = document.getElementById("gio-chuc");
const gioDonVi = document.getElementById("gio-don-vi");
const phutChuc = document.getElementById("phut-chuc");
const phutDonVi = document.getElementById("phut-don-vi");
const giayChuc = document.getElementById("giay-chuc");
const giayDonVi = document.getElementById("giay-don-vi");

const ganAnhSo = (img, chuSo) => {
    const duongDanMoi = `images/0${chuSo}.gif`;
    if (img.getAttribute("src") !== duongDanMoi) {
        img.src = duongDanMoi;
        img.alt = String(chuSo);
    }
};

const doiAnh = (so, anhChuc, anhDonVi) => {
    const hangChuc = Math.floor(so / 10);
    const hangDonVi = so % 10;

    ganAnhSo(anhChuc, hangChuc);
    ganAnhSo(anhDonVi, hangDonVi);
};

const capNhat = () => {
    const bayGio = new Date();
    const gio = bayGio.getHours();
    const phut = bayGio.getMinutes();
    const giay = bayGio.getSeconds();

    doiAnh(gio, gioChuc, gioDonVi);
    doiAnh(phut, phutChuc, phutDonVi);
    doiAnh(giay, giayChuc, giayDonVi);

    const dinhDang = (so) => String(so).padStart(2, "0");
    dongHo.setAttribute("aria-label", `${dinhDang(gio)}:${dinhDang(phut)}:${dinhDang(giay)}`);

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

capNhat();
setInterval(capNhat, 1000);
setInterval(() => {
    dongHo.classList.toggle("an-hai-cham");
}, 500);
