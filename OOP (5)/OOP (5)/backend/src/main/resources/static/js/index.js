document.addEventListener("DOMContentLoaded", () => {
    setupMenu();
});

function setupMenu() {
    const menu = document.querySelector(".dropdown-menu");
    if (!menu) return;

    // Lấy dữ liệu user từ localStorage
    const currentUserStr = localStorage.getItem("currentUser");
    const currentUser = currentUserStr ? JSON.parse(currentUserStr) : null;
    const userId = currentUser ? currentUser.id : null;
    const role = currentUser ? currentUser.role : null;

    // Tạo danh sách menu mặc định
    const menuItems = [];

    // ================================
    // KHÁCH CHƯA ĐĂNG NHẬP
    // ================================
    if (!userId) {
        menuItems.push(
            { text: "Trang chủ", link: "index.html" },
            { text: "Sản phẩm", link: "product.html" },
            { text: "Đăng nhập", link: "login.html" }
        );
    }
    // ================================
    // USER ĐĂNG NHẬP
    // ================================
    else {
        menuItems.push(
            { text: "Trang chủ", link: "index.html" },
            { text: "Sản phẩm", link: "product.html" },
            { text: "Giỏ hàng", link: "cart.html" },
            { text: "Sản phẩm đã mua", link: "purchased.html" },
            { text: "Sách đang thuê", link: "renting.html" },
            { text: "Lịch sử giao dịch", link: "history.html" },
            { text: "Đăng xuất", link: "#", id: "logoutBtn" }
        );
    }

    // ================================
    // RENDER MENU ĐÚNG CHUẨN HTML
    // ================================
    menu.innerHTML = menuItems
        .map(item =>
            `<a href="${item.link}" ${item.id ? `id="${item.id}"` : ""}>${item.text}</a>`
        )
        .join("");

    // ================================
    // XỬ LÝ ĐĂNG XUẤT
    // ================================
    const logoutBtn = document.getElementById("logoutBtn");
    if (logoutBtn) {
        logoutBtn.addEventListener("click", (e) => {
            e.preventDefault();
            localStorage.removeItem("currentUser");
            alert("Đã đăng xuất!");
            window.location.href = "index.html";
        });
    }
}
// Điều hướng khi bấm vào card Danh mục ở trang chủ
function goToCategory(type) {
    // Sách bán + Thuê sách đều dùng category "sach"
    if (type === "sach" || type === "rent") {
        window.location.href = "product.html?category=sach";
    } else if (type === "vpp") {
        window.location.href = "product.html?category=vpp";
    } else {
        // fallback: chỉ mở trang sản phẩm
        window.location.href = "product.html";
    }
}
