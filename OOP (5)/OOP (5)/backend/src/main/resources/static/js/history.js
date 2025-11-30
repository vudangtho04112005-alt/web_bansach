const BASE_URL = "http://localhost:8080";

document.addEventListener("DOMContentLoaded", () => {
    const userStr = localStorage.getItem("currentUser");
    if (!userStr) {
        alert("Vui lòng đăng nhập để xem lịch sử giao dịch!");
        window.location.href = "login.html";
        return;
    }
    const user = JSON.parse(userStr);
    loadHistory(user.id);
});

async function loadHistory(userId) {
    const container = document.getElementById("historyList");
    container.innerHTML = "Đang tải...";

    try {
        const [orderRes, rentalRes] = await Promise.all([
            fetch(`${BASE_URL}/api/orders/history/${userId}`),
            fetch(`${BASE_URL}/api/rent/history/${userId}`)
        ]);

        const orders = orderRes.ok ? await orderRes.json() : [];
        const rentals = rentalRes.ok ? await rentalRes.json() : [];

        // Chuẩn hoá dữ liệu để trộn lại
        const orderItems = orders.map(o => ({
            type: "MUA",
            date: o.createdAt,
            name: `Đơn mua #${o.id}`,
            total: o.total,
        }));

        const rentalItems = rentals.map(r => ({
            type: "THUÊ",
            date: r.rentDate,
            name: `Thuê: ${r.bookName}`,
            total: r.totalPrice,
        }));

        // Trộn & sort theo ngày mới → cũ
        const all = [...orderItems, ...rentalItems].sort(
            (a, b) => new Date(b.date) - new Date(a.date)
        );

        if (all.length === 0) {
            container.innerHTML = "Chưa có giao dịch nào.";
            return;
        }

        container.innerHTML = "";
        all.forEach(item => {
            const div = document.createElement("div");
            div.className = "list-item";
            const total = (item.total || 0).toLocaleString("vi-VN") + "đ";

            div.innerHTML = `
                <div class="item-info">
                    <div class="item-title">${item.name}</div>
                    <div class="item-sub">
                        Ngày: ${item.date} – Loại: ${item.type === "MUA" ? "Mua sách" : "Thuê sách"}
                    </div>
                </div>
                <div class="item-right">
                    <div class="item-price">${total}</div>
                </div>
            `;
            container.appendChild(div);
        });

    } catch (e) {
        console.error(e);
        container.innerHTML = "Lỗi kết nối server.";
    }
}
