const dsKyQuan = [
    {
        ten: "Vịnh Hạ Long",
        viTri: "Tỉnh Quảng Ninh",
        anh: "images/1-vinh-ha-long.jpg",
        rong: 1280,
        cao: 855,
        moTaNgan: "Gần 2.000 đảo đá vôi, Di sản thiên nhiên thế giới, thuộc Quảng Ninh.",
        moTaChiTiet: "Vịnh Hạ Long trải rộng trên vùng biển Đông Bắc với gần 2.000 hòn đảo đá vôi lớn nhỏ nhô lên trên mặt nước xanh ngọc. Nơi đây được UNESCO công nhận là Di sản thiên nhiên thế giới và nổi tiếng với các trải nghiệm du thuyền, chèo kayak xuyên hang và ngắm cảnh từ đảo Titop."
    },
    {
        ten: "Hang Sơn Đoòng",
        viTri: "Tỉnh Quảng Bình",
        anh: "images/2-son-doong.jpg",
        rong: 768,
        cao: 1024,
        moTaNgan: "Hang động tự nhiên lớn nhất thế giới, thuộc Quảng Bình.",
        moTaChiTiet: "Hang Sơn Đoòng nằm trong Vườn quốc gia Phong Nha – Kẻ Bàng, được ghi nhận là hang động tự nhiên lớn nhất thế giới. Bên trong hang có cả dòng sông ngầm, khu rừng nguyên sinh riêng và những hố sụt đón ánh nắng tạo nên khung cảnh kỳ vĩ hiếm có."
    },
    {
        ten: "Thác Bản Giốc",
        viTri: "Tỉnh Cao Bằng",
        anh: "images/3-thac-ban-gioc.jpg",
        rong: 1280,
        cao: 960,
        moTaNgan: "Thác nước đẹp nhất Việt Nam, nằm ở Cao Bằng.",
        moTaChiTiet: "Thác Bản Giốc tọa lạc trên dòng sông Quây Sơn tại vùng biên giới tỉnh Cao Bằng. Thác đổ xuống qua nhiều tầng đá vôi phủ rêu xanh, bọt nước tung trắng xóa giữa núi non hùng vĩ, là một trong những thác nước tự nhiên lớn và đẹp nhất khu vực Đông Nam Á."
    },
    {
        ten: "Fansipan",
        viTri: "Tỉnh Lào Cai",
        anh: "images/4-fansipan.jpg",
        rong: 1280,
        cao: 854,
        moTaNgan: "“Mái nhà Đông Dương”, cao 3.147 m, thuộc Lào Cai.",
        moTaChiTiet: "Fansipan thuộc dãy Hoàng Liên Sơn, là đỉnh núi cao nhất Việt Nam cũng như ba nước Đông Dương với độ cao 3.147 m. Du khách có thể chinh phục bằng tuyến trekking hoặc đi cáp treo để ngắm biển mây bồng bềnh và toàn cảnh vùng núi Tây Bắc."
    },
    {
        ten: "Đồng bằng sông Cửu Long",
        viTri: "Khu vực miền Nam",
        anh: "images/5-mekong.jpg",
        rong: 1280,
        cao: 853,
        moTaNgan: "Vựa lúa, miệt vườn sông nước trù phú miền Nam.",
        moTaChiTiet: "Đồng bằng sông Cửu Long nổi bật với mạng lưới sông ngòi, kênh rạch chằng chịt cùng những cánh đồng lúa rộng lớn và vườn cây ăn trái bốn mùa. Nét văn hóa chợ nổi trên sông cùng con người hiền hòa tạo nên sức hấp dẫn riêng biệt của miền Tây Nam Bộ."
    },
    {
        ten: "Động Phong Nha",
        viTri: "Tỉnh Quảng Bình",
        anh: "images/6-phong-nha.jpg",
        rong: 1280,
        cao: 763,
        moTaNgan: "Hệ thống hang động kỳ vĩ, Di sản thiên nhiên thế giới.",
        moTaChiTiet: "Động Phong Nha nổi tiếng với hệ thống sông ngầm dài và những khối thạch nhũ, măng đá muôn hình vạn trạng được hình thành qua hàng triệu năm. Nằm trong quần thể Di sản thiên nhiên thế giới Phong Nha – Kẻ Bàng, đây là điểm đến hàng đầu cho du khách yêu thiên nhiên."
    }
];

const luoiKyQuan = document.getElementById("wonders-grid");
const mauKyQuan = document.getElementById("mau-ky-quan");
const modal = document.getElementById("modal-chi-tiet");
const modalAnh = document.getElementById("modal-anh");
const modalTieuDe = document.getElementById("modal-tieu-de");
const modalViTri = document.getElementById("modal-vi-tri");
const modalMoTa = document.getElementById("modal-mo-ta");
const nutDong = document.getElementById("nut-dong");

let phanTuTruocDo = null;

function moChiTiet(kyQuan, thuTu, phanTuMo) {
    phanTuTruocDo = phanTuMo;

    modalAnh.src = kyQuan.anh;
    modalAnh.alt = kyQuan.ten;
    modalTieuDe.textContent = `${thuTu}. ${kyQuan.ten}`;
    modalViTri.textContent = `Vị trí: ${kyQuan.viTri}`;
    modalMoTa.textContent = kyQuan.moTaChiTiet;

    modal.hidden = false;
    nutDong.focus();
}

function dongChiTiet() {
    modal.hidden = true;

    if (phanTuTruocDo) {
        phanTuTruocDo.focus();
        phanTuTruocDo = null;
    }
}

function hienThiDanhSach() {
    dsKyQuan.forEach((kyQuan, chiSo) => {
        const thuTu = chiSo + 1;
        const the = mauKyQuan.content.firstElementChild.cloneNode(true);
        const anh = the.querySelector("img");
        const tieuDe = the.querySelector("h2");
        const moTa = the.querySelector("p");

        anh.src = kyQuan.anh;
        anh.alt = kyQuan.ten;
        anh.width = kyQuan.rong;
        anh.height = kyQuan.cao;
        tieuDe.textContent = `${thuTu}. ${kyQuan.ten}`;
        moTa.textContent = kyQuan.moTaNgan;

        the.setAttribute("aria-label", `Xem chi tiết ${thuTu}. ${kyQuan.ten}`);

        the.addEventListener("click", () => {
            moChiTiet(kyQuan, thuTu, the);
        });

        the.addEventListener("keydown", (suKien) => {
            if (suKien.key === "Enter" || suKien.key === " ") {
                suKien.preventDefault();
                moChiTiet(kyQuan, thuTu, the);
            }
        });

        luoiKyQuan.append(the);
    });
}

nutDong.addEventListener("click", dongChiTiet);

modal.addEventListener("click", (suKien) => {
    if (suKien.target === modal) {
        dongChiTiet();
    }
});

document.addEventListener("keydown", (suKien) => {
    if (suKien.key === "Escape" && !modal.hidden) {
        dongChiTiet();
    }
});

hienThiDanhSach();
