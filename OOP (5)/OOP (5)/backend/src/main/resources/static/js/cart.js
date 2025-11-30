// js/cart.js

// 1. KHAI BÁO BIẾN BASE_URL (Bắt buộc phải có)
const BASE_URL = "http://localhost:8080";

document.addEventListener("DOMContentLoaded", () => {
    loadCart();
});

// Biến toàn cục để lưu UserId (Dùng cho các hàm xóa/sửa)
let currentUserId = null;

// ==========================================================
// 1. HÀM TẢI VÀ VẼ GIỎ HÀNG (RENDER)
// ==========================================================
async function loadCart() {
    const table = document.querySelector(".cart-table");
    const summary = document.querySelector(".cart-summary");

    // 1. Kiểm tra đăng nhập
    const userStr = localStorage.getItem("currentUser");
    if (!userStr) {
        table.innerHTML = "<p style='text-align:center; padding: 20px;'>Vui lòng đăng nhập để xem giỏ hàng.</p>";
        if (summary) summary.style.display = "none";
        return;
    }

    const user = JSON.parse(userStr);
    currentUserId = user.id; // Lưu lại ID User
    table.innerHTML = "<p style='text-align:center; padding: 20px;'>Đang tải dữ liệu...</p>"; // Hiển thị trạng thái tải

    try {
        // 2. GỌI API LẤY GIỎ HÀNG
        const response = await fetch(`${BASE_URL}/api/cart/${currentUserId}`);

        if (!response.ok) {
            throw new Error("Lỗi tải giỏ hàng");
        }

        const cartItems = await response.json();

        // 3. VẼ BẢNG VÀ TÍNH TỔNG
        let html = `
            <div class="cart-row cart-header">
                <div class="cart-col-product">Sản phẩm</div>
                <div class="cart-col">Giá</div>
                <div class="cart-col">Số lượng</div>
                <div class="cart-col">Thành tiền</div>
                <div class="cart-col">Thao tác</div>
            </div>
        `;

        let total = 0;

        if (cartItems.length === 0) {
            html += `<p style='text-align:center; padding:20px'>Giỏ hàng trống.</p>`;
        } else {
            cartItems.forEach(item => {
                const product = item.product;
                const img = product.image ? `assets/${product.image}` : "assets/abc.png";
                const money = product.price * item.quantity;
                total += money;

                html += `
                <div class="cart-row">
                    <div class="cart-col-product">
                        <img src="${img}" class="cart-img" onerror="this.src='assets/abc.png'">
                        <span>${product.name}</span>
                    </div>
                    <div class="cart-col">${product.price.toLocaleString()}đ</div>
                    
                    <div class="cart-col qty-control">
                        <button onclick="updateQty(${item.id}, ${item.quantity - 1})">-</button>
                        <span>${item.quantity}</span>
                        <button onclick="updateQty(${item.id}, ${item.quantity + 1})">+</button>
                    </div>

                    <div class="cart-col">${money.toLocaleString()}đ</div>
                    
                    <div class="cart-col">
                        <button class="btn-remove" onclick="removeItem(${item.id})">🗑️</button>
                    </div>
                </div>
                `;
            });
        }

        table.innerHTML = html;

        // Hiển thị tổng tiền
        if (summary) {
            summary.style.display = "block";
            summary.innerHTML = `
    <p><strong>Tạm tính:</strong> ${total.toLocaleString()}đ</p>
    <p><strong>Phí vận chuyển:</strong> 0đ</p>
    <hr>
    <h3>Tổng cộng: ${total.toLocaleString()}đ</h3>
    <button class="checkout-btn" onclick="checkout()">Thanh toán</button>
`;

        }

    } catch (error) {
        console.error("Lỗi chi tiết:", error);
        table.innerHTML = "<p style='color:red; text-align:center'>Lỗi kết nối Server Backend! Vui lòng kiểm tra Terminal.</p>";
    }
}


// ==========================================================
// 2. HÀM CẬP NHẬT SỐ LƯỢNG (DÙNG PUT)
// ==========================================================
async function updateQty(itemId, newQty) {
    if (newQty < 1) {
        // Nếu giảm về 0 thì gọi hàm xóa
        removeItem(itemId);
        return;
    }

    try {
        const res = await fetch(`${BASE_URL}/api/cart/update/${itemId}?qty=${newQty}`, {
            method: "PUT"
        });
        if (res.ok) {
            loadCart(); // Tải lại giỏ hàng để cập nhật giá tiền
        }
    } catch (e) {
        console.error(e);
    }
}

// ==========================================================
// 3. HÀM XÓA SẢN PHẨM (DÙNG DELETE)
// ==========================================================
async function removeItem(itemId) {
    if (!confirm("Bạn có chắc muốn xóa sản phẩm này?")) return;

    try {
        const res = await fetch(`${BASE_URL}/api/cart/remove/${itemId}`, {
            method: "DELETE"
        });
        if (res.ok) {
            loadCart(); // Tải lại giỏ hàng
        }
    } catch (e) {
        console.error(e);
    }
}
// ==========================================================
// 4. HÀM THANH TOÁN: TẠO ĐƠN HÀNG TỪ GIỎ HÀNG
// ==========================================================
async function checkout() {
    // Lấy user đang đăng nhập
    const userStr = localStorage.getItem("currentUser");
    if (!userStr) {
        alert("Bạn cần đăng nhập trước khi thanh toán.");
        window.location.href = "login.html";
        return;
    }

    const user = JSON.parse(userStr);
    const userId = user.id;

    try {
        // Lấy lại giỏ hàng để đảm bảo dữ liệu mới nhất
        const resCart = await fetch(`${BASE_URL}/api/cart/${userId}`);
        if (!resCart.ok) {
            alert("Không lấy được giỏ hàng, vui lòng thử lại.");
            return;
        }

        const cartItems = await resCart.json();
        if (!cartItems || cartItems.length === 0) {
            alert("Giỏ hàng trống, không thể thanh toán.");
            return;
        }

        // Tạo OrderDTO gửi lên backend
        const orderDTO = {
            userId: String(userId),
            items: cartItems.map(item => ({
                productId: item.product.id,   // Product có field id
                quantity: item.quantity
            }))
            // total + createdAt backend tự tính
        };

        const resOrder = await fetch(`${BASE_URL}/api/orders/create`, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(orderDTO)
        });

        if (!resOrder.ok) {
            const msg = await resOrder.text();
            alert("Thanh toán thất bại: " + msg);
            return;
        }

        const msg = await resOrder.text(); // "Tạo đơn hàng thành công! ID = ..."
        alert("✅ Thanh toán thành công!\n" + msg);

        // TODO: nếu bạn làm API clear cart thì gọi ở đây,
        // còn tạm thời chỉ load lại cho sạch giao diện:
        loadCart();

        // Chuyển sang trang lịch sử giao dịch
        window.location.href = "history.html";

    } catch (err) {
        console.error(err);
        alert("Có lỗi khi thanh toán, vui lòng thử lại sau.");
    }
}
