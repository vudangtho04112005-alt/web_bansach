// ==============================
//   LỊCH SỬ GIAO DỊCH – BOOKSTORE
// ==============================

// Lấy user từ localStorage (phải đăng nhập)
function getUser() {
    return JSON.parse(localStorage.getItem("user"));
}

async function loadHistory() {
    const user = getUser();

    if (!user) {
        document.getElementById("historyList").innerHTML =
            "<p>Bạn phải đăng nhập để xem lịch sử giao dịch.</p>";
        return;
    }

    try {
        const res = await fetch(`http://localhost:8080/api/orders/history/${user.id}`);
        const data = await res.json();

        renderHistory(data);

    } catch (err) {
        console.error(err);
        document.getElementById("historyList").innerHTML =
            "<p>Lỗi khi tải lịch sử giao dịch.</p>";
    }
}

function renderHistory(history) {
    const box = document.getElementById("historyList");
    box.innerHTML = "";

    if (!history || history.length === 0) {
        box.innerHTML = "<p>Bạn chưa có giao dịch nào.</p>";
        return;
    }

    history.forEach(order => {
        const itemsHTML = order.items
            .map(i => `
                <li>
                    <strong>${i.name}</strong> — SL: ${i.quantity}
                    (${i.price.toLocaleString()}đ)
                </li>
            `)
            .join("");

        box.innerHTML += `
            <div class="history-card">
                <p><strong>Mã đơn:</strong> ${order.orderId}</p>
                <p><strong>Ngày đặt:</strong> ${order.date}</p>
                <p><strong>Loại:</strong> ${order.type}</p>
                <p><strong>Tổng tiền:</strong> ${order.total.toLocaleString()}đ</p>

                <ul>${itemsHTML}</ul>
            </div>
        `;
    });
}

// Khi trang load → gọi API
document.addEventListener("DOMContentLoaded", loadHistory);
