// js/purchased.js

const BASE_URL = "http://localhost:8080";
const DEFAULT_IMAGE = "assets/abc.png";

document.addEventListener("DOMContentLoaded", () => {
    const userStr = localStorage.getItem("currentUser");
    if (!userStr) {
        alert("Vui lòng đăng nhập để xem lịch sử giao dịch!");
        window.location.href = "login.html";
        return;
    }

    const user = JSON.parse(userStr);

    // Gọi song song: đơn mua + đơn thuê
    loadOrderHistory(user.id);
    loadRentalHistory(user.id);
});

/* ================== PHẦN ĐƠN MUA (đã có sẵn) ================== */
// Nếu bạn đã có hàm loadOrderHistory trước đó thì giữ lại hàm cũ.
// Ở đây mình ví dụ gọi API /api/orders/history/{userId}
async function loadOrderHistory(userId) {
    try {
        const res = await fetch(`${BASE_URL}/api/orders/history/${userId}`);
        if (!res.ok) return;

        const orders = await res.json();
        const container = document.getElementById("historyList");

        orders.forEach((order, index) => {
            const total = (order.total || 0).toLocaleString('vi-VN') + "đ";
            const createdAt = order.createdAt || "";

            const item = document.createElement("div");
            item.className = "list-item";

            item.innerHTML = `
                <img src="${order.firstImage ? 'assets/' + order.firstImage : DEFAULT_IMAGE}"
                     class="list-img"
                     onerror="this.src='${DEFAULT_IMAGE}'">
                <div class="item-info">
                    <div class="item-title">Đơn mua #${index + 1}</div>
                    <div class="item-sub">
                        Ngày: ${createdAt}<br>
                        Số sản phẩm: ${order.items ? order.items.length : 0}
                    </div>
                </div>
                <div class="item-right">
                    <div class="item-price">${total}</div>
                    <div class="item-qty">Hình thức: Mua sách / VPP</div>
                </div>
            `;
            container.appendChild(item);
        });
    } catch (e) {
        console.error("Lỗi load lịch sử mua:", e);
    }
}

/* ================== ⭐ PHẦN LỊCH SỬ THUÊ SÁCH ================== */

async function loadRentalHistory(userId) {
    try {
        const res = await fetch(`${BASE_URL}/api/rent/history/${userId}`);
        if (!res.ok) return;

        const rentals = await res.json();
        const container = document.getElementById("historyList");

        rentals.forEach((rental, index) => {
            const total = (rental.totalPrice || 0).toLocaleString('vi-VN') + "đ";
            const rentDate = rental.rentDate || "";
            const returnDate = rental.returnDate || "";
            const statusText = rental.actualReturnDate ? "Đã trả" : "Đang thuê";

            const imgSrc = rental.image ? `assets/${rental.image}` : DEFAULT_IMAGE;

            const item = document.createElement("div");
            item.className = "list-item";

            item.innerHTML = `
                <img src="${imgSrc}"
                     class="list-img"
                     onerror="this.src='${DEFAULT_IMAGE}'">
                <div class="item-info">
                    <div class="item-title">Thuê: ${rental.bookName || rental.bookId}</div>
                    <div class="item-sub">
                        Từ: ${rentDate} &nbsp;–&nbsp; Đến: ${returnDate}<br>
                        Trạng thái: ${statusText}
                    </div>
                </div>
                <div class="item-right">
                    <div class="item-price">${total}</div>
                    <div class="item-qty">Hình thức: Thuê sách</div>
                </div>
            `;

            container.appendChild(item);
        });
    } catch (e) {
        console.error("Lỗi load lịch sử thuê:", e);
    }
}
