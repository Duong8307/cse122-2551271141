const noiDung = document.querySelector(".noi-dung");
const menuLinks = document.querySelectorAll(".menu a");
const chuDes = document.querySelectorAll(".chu-de");
const subLinks = document.querySelectorAll(".menu-con a");
const baiTaps = document.querySelectorAll(".bai-tap");

const chonChuDe = (id) => {
    noiDung.classList.add("js-active");

    chuDes.forEach((sec) => {
        sec.classList.toggle("hien-thi", sec.id === id);
    });

    menuLinks.forEach((link) => {
        link.classList.toggle("active", link.getAttribute("href") === `#${id}`);
    });
};

const chonBaiTap = (id) => {
    baiTaps.forEach((item) => {
        item.classList.toggle("hien-thi", item.id === id);
    });
};

menuLinks.forEach((link) => {
    link.addEventListener("click", (e) => {
        const targetId = link.getAttribute("href").slice(1);
        if (document.getElementById(targetId)) {
            e.preventDefault();
            chonChuDe(targetId);
            history.replaceState(null, "", `#${targetId}`);
        }
    });
});

subLinks.forEach((link) => {
    link.addEventListener("click", (e) => {
        const targetId = link.getAttribute("href").slice(1);
        if (document.getElementById(targetId)) {
            e.preventDefault();
            chonChuDe("html");
            chonBaiTap(targetId);
            history.replaceState(null, "", `#${targetId}`);
        }
    });
});

const hashBanDau = window.location.hash.slice(1);
if (hashBanDau) {
    const mucTieu = document.getElementById(hashBanDau);
    if (mucTieu && mucTieu.classList.contains("chu-de")) {
        chonChuDe(hashBanDau);
    } else if (mucTieu && mucTieu.classList.contains("bai-tap")) {
        chonChuDe("html");
        chonBaiTap(hashBanDau);
    }
}
