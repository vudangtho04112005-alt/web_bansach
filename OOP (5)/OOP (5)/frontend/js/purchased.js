async function loadPurchased() {
    const user = JSON.parse(localStorage.getItem("user"));
    if (!user) return;

    const res = await fetch(`http://localhost:8080/api/orders/history/${user.id}`);
    const history = await res.json();

    const list = document.getElementById("purchasedList");
    list.innerHTML = "";

    history.forEach(o => {
        list.innerHTML += `
            <div class="history-item">
                <p>Mã đơn: ${o.orderId}</p>
                <p>Tổng tiền: ${o.total.toLocaleString()} đ</p>
            </div>
        `;
    });
}

document.addEventListener("DOMContentLoaded", loadPurchased);
