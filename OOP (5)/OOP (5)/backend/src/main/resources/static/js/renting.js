const BASE_URL = "http://localhost:8080";
const DEFAULT_IMAGE = "assets/abc.png";

document.addEventListener("DOMContentLoaded", () => {
    const userStr = localStorage.getItem("currentUser");
    if (!userStr) {
        alert("Vui lòng đăng nhập để xem sách đang thuê!");
        window.location.href = "login.html";
        return;
    }

    const user = JSON.parse(userStr);
    loadRenting(user.id);
});

async function loadRenting(userId) {
    const container = document.getElementById("rentingList");
    if (!container) return;

    container.innerHTML = `
        <p style="text-align:center; padding:30px; color:#666;">
            Đang tải dữ liệu...
        </p>
    `;

    try {
        // ✅ Khớp với RentalController: /api/rent/current/{userId}
        const res = await fetch(`${BASE_URL}/api/rent/current/${userId}`);

        if (!res.ok) {
            const text = await res.text();
            console.error("Lỗi Backend:", res.status, text);
            container.innerHTML = `
                <div class="list-box" style="color:red; text-align:center; padding:20px;">
                    Lỗi Backend (${res.status}). Nội dung: ${text}
                </div>`;
            return;
        }

        const rentals = await res.json();

        if (!rentals || rentals.length === 0) {
            container.innerHTML = `
                <div class="list-box" style="text-align:center; padding:20px;">
                    Hiện bạn chưa thuê cuốn sách nào.
                </div>`;
            return;
        }

        container.innerHTML = "";

        rentals.forEach(rental => {
            const imgSrc = rental.image ? `assets/${rental.image}` : DEFAULT_IMAGE;
            const total = (rental.totalPrice || 0).toLocaleString("vi-VN") + "đ";
            const rentDate = rental.rentDate || "";
            const returnDate = rental.returnDate || "";
            const statusText = rental.actualReturnDate ? "Đã trả" : "Đang thuê";

            const item = document.createElement("div");
            item.className = "list-item";

            item.innerHTML = `
                <img src="${imgSrc}" class="list-img"
                     onerror="this.src='${DEFAULT_IMAGE}'">
                <div class="item-info">
                    <div class="item-title">${rental.bookName || "Sách #" + rental.bookId}</div>
                    <div class="item-sub">
                        Thuê từ: ${rentDate} &nbsp;–&nbsp; Đến: ${returnDate}<br>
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

    } catch (err) {
        console.error("Lỗi kết nối /api/rent/current:", err);
        container.innerHTML = `
            <div class="list-box" style="color:red; text-align:center; padding:20px;">
                Lỗi kết nối Server! Vui lòng kiểm tra lại Backend.
            </div>`;
    }
}
