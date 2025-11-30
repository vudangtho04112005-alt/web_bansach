/***************************************************
 ***************************************************/

// API root
const API = "http://localhost:8080/api/admin";

/***************************************************
 *  HÀM DÙNG CHUNG
 ***************************************************/
async function fetchAPI(url, method = "GET", body = null) {
    const options = {
        method,
        headers: { "Content-Type": "application/json" }
    };

    if (body) options.body = JSON.stringify(body);

    try {
        const res = await fetch(url, options);
        return await res.json();
    } catch (err) {
        console.error("API Error:", err);
        return null;
    }
}

/***************************************************
 ***************************************************/
async function loadDashboard() {
    if (!document.getElementById("totalUsers")) return;

    const data = await fetchAPI(`${API}/dashboard`);

    document.getElementById("totalUsers").textContent = data.totalUsers;
    document.getElementById("totalProducts").textContent = data.totalProducts;
    document.getElementById("totalOrders").textContent = data.totalOrders;
    document.getElementById("totalRevenue").textContent = data.totalRevenue + "đ";
}

/***************************************************
 *  PRODUCTS – products.html
 ***************************************************/
async function loadProducts() {
    const container = document.getElementById("productTable");

    if (!container) return;

    const list = await fetchAPI(`${API}/products`);
    container.innerHTML = "";

    list.forEach((p, index) => {
        container.innerHTML += `
            <tr>
                <td>${index + 1}</td>
                <td>${p.id}</td>
                <td>${p.name}</td>
                <td>${p.price}đ</td>
                <td>${p.category}</td>
                <td><img src="${p.image}" class="thumb"></td>
                <td>
                    <button onclick="editProduct('${p.id}')">Sửa</button>
                    <button onclick="deleteProduct('${p.id}')">Xóa</button>
                </td>
            </tr>
        `;
    });
}

// Xoá sản phẩm
async function deleteProduct(id) {
    if (!confirm("Bạn chắc chắn muốn xóa?")) return;

    const res = await fetchAPI(`${API}/products/${id}`, "DELETE");

    alert(res.message || "Đã xóa!");
    loadProducts();
}

// Sửa sản phẩm
function editProduct(id) {
    alert("Tính năng chỉnh sửa sản phẩm đang phát triển...");
}

/***************************************************
 ***************************************************/
async function loadUsers() {
    const container = document.getElementById("userTable");
    if (!container) return;

    const list = await fetchAPI(`${API}/users`);
    container.innerHTML = "";

    list.forEach((u, i) => {
        container.innerHTML += `
            <tr>
                <td>${i + 1}</td>
                <td>${u.id}</td>
                <td>${u.name}</td>
                <td>${u.email}</td>
                <td>${u.role}</td>
                <td>
                    <button onclick="deleteUser('${u.id}')">Xóa</button>
                </td>
            </tr>
        `;
    });
}

// Xoá user
async function deleteUser(id) {
    if (!confirm("Xóa người dùng này?")) return;

    const res = await fetchAPI(`${API}/users/${id}`, "DELETE");

    alert(res.message || "Đã xóa!");
    loadUsers();
}

/***************************************************
 *  ORDERS  orders.html
 ***************************************************/
async function loadOrders() {
    const container = document.getElementById("orderTable");
    if (!container) return;

    const list = await fetchAPI(`${API}/orders`);
    container.innerHTML = "";

    list.forEach((o, i) => {
        container.innerHTML += `
            <tr>
                <td>${i + 1}</td>
                <td>${o.id}</td>
                <td>${o.userName}</td>
                <td>${o.total}đ</td>
                <td>${o.status}</td>
                <td>${o.date}</td>
                <td>
                    <button onclick="viewOrder('${o.id}')">Chi tiết</button>
                </td>
            </tr>
        `;
    });
}

// Chi tiết đơn hàng
function viewOrder(id) {
    alert("Chức năng xem chi tiết đơn hàng đang phát triển...");
}

/***************************************************
 *  RENTAL  rental.html
 ***************************************************/
async function loadRentals() {
    const container = document.getElementById("rentalTable");
    if (!container) return;

    const list = await fetchAPI(`${API}/rentals`);
    container.innerHTML = "";

    list.forEach((r, i) => {
        container.innerHTML += `
            <tr>
                <td>${i + 1}</td>
                <td>${r.userName}</td>
                <td>${r.bookName}</td>
                <td>${r.rentDate}</td>
                <td>${r.returnDate}</td>
                <td>${r.status}</td>
            </tr>
        `;
    });
}

/***************************************************
 * TỰ ĐỘNG KHỞI CHẠY THEO TRANG
 ***************************************************/
document.addEventListener("DOMContentLoaded", () => {
    loadDashboard();
    loadProducts();
    loadUsers();
    loadOrders();
    loadRentals();
});
