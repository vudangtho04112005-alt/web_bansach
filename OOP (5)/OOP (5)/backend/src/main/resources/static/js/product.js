// js/product.js

const BASE_URL = "http://localhost:8080";
const DEFAULT_IMAGE = "assets/abc.png";
const ITEMS_PER_PAGE = 20;

// Biến toàn cục
window.allProducts = [];
window.currentPage = 1;
window.filteredProducts = [];
window.hasSearched = false;

// ============================================
// KHỞI TẠO KHI TRANG LOAD
// ============================================
document.addEventListener("DOMContentLoaded", () => {
    // Nếu đang ở trang Danh sách (có lưới sản phẩm)
    if (document.getElementById("productGrid")) {
        loadProductsData();
        initFilterBar();
    }

    // Nếu đang ở trang Chi tiết (có khung chi tiết)
    if (document.getElementById("productDetail") || document.getElementById("productTitle")) {
        loadProductDetail();
    }
});

// ============================================
// 1. LOAD DỮ LIỆU TỪ API (LẦN ĐẦU TIÊN)
// ============================================
async function loadProductsData() {
    try {
        const response = await fetch(`${BASE_URL}/api/products`);

        if (!response.ok) {
            throw new Error("Lỗi kết nối Backend");
        }

        const data = await response.json();
        console.log("Dữ liệu từ Backend:", data); // DEBUG

        // Map dữ liệu từ Backend
        window.allProducts = data.map(p => ({
            id: p.id,
            title: p.name,
            price: p.price,
            category: (p.category || "sach").toLowerCase().trim(), // "sach" hoặc "vpp"
            description: "Mô tả đang cập nhật...",
            image: p.image ? `assets/${p.image}` : DEFAULT_IMAGE
        }));

        console.log("Sản phẩm sau khi map:", window.allProducts); // DEBUG

        // Áp dụng filter dựa trên URL (?category=, ?q=)
        applyFilterFromUrl();

    } catch (error) {
        console.error("Lỗi:", error);
        document.getElementById("productGrid").innerHTML = `<p style="color:red; text-align:center">
            Không thể tải sản phẩm.<br>
            Hãy kiểm tra xem Backend đã chạy chưa?
        </p>`;
    }
}

// ============================================
// ĐỌC ?category= & ?q= TRONG URL ĐỂ TỰ FILTER
// ============================================
function applyFilterFromUrl() {
    // Cần có dữ liệu sản phẩm
    if (!window.allProducts || window.allProducts.length === 0) return;

    const params = new URLSearchParams(window.location.search);
    const cate = params.get("category"); // 'sach' hoặc 'vpp'
    const keyword = params.get("q") || "";

    const categoryFilter = document.getElementById("categoryFilter");
    const searchInput = document.getElementById("searchInput");

    // Không có gì trong URL => trạng thái trống ban đầu
    if (!cate && !keyword) {
        renderEmptyState();
        return;
    }

    // Set sẵn giá trị cho filter ở giao diện
    if (categoryFilter && cate) {
        categoryFilter.value = cate;
    }
    if (searchInput && keyword) {
        searchInput.value = keyword;
    }

    // Nếu hàm filter đã được gán thì gọi
    if (window.updateFilterProducts) {
        window.currentPage = 1;
        window.hasSearched = true;
        window.updateFilterProducts();
    }
}

// ============================================
// HIỂN THỊ TRẠNG THÁI TRỐNG BAN ĐẦU
// ============================================
function renderEmptyState() {
    const grid = document.getElementById("productGrid");
    grid.innerHTML = "<p style='text-align: center; padding: 40px; color: #999;'>Hãy chọn danh mục và bấm OK để xem sản phẩm</p>";
    document.getElementById("paginationContainer").innerHTML = "";
}

// ============================================
// 2. HIỂN THỊ GIAO DIỆN (RENDER HTML) VỚI PHÂN TRANG
// ============================================
function renderProducts(list) {
    const grid = document.getElementById("productGrid");
    grid.innerHTML = "";

    if (!list || list.length === 0) {
        grid.innerHTML = "<p style='text-align: center; padding: 40px;'>Không tìm thấy sản phẩm nào.</p>";
        document.getElementById("paginationContainer").innerHTML = "";
        return;
    }

    // Tính toán phân trang
    const totalPages = Math.ceil(list.length / ITEMS_PER_PAGE);
    const startIdx = (window.currentPage - 1) * ITEMS_PER_PAGE;
    const endIdx = startIdx + ITEMS_PER_PAGE;
    const pageProducts = list.slice(startIdx, endIdx);

    // Hiển thị sản phẩm của trang hiện tại
    pageProducts.forEach(p => {
        const priceFormatted = p.price.toLocaleString('vi-VN') + 'đ';
        const imgHtml = `<img src="${p.image}" onerror="this.src='${DEFAULT_IMAGE}'" alt="${p.title}">`;

        grid.innerHTML += `
            <div class="product-card" onclick="openDetail('${p.id}')">
                ${imgHtml}
                <div class="product-info">
                    <h3>${p.title}</h3>
                    <p style="color: #d0011b; font-weight: bold;">${priceFormatted}</p>
                    <button onclick="event.stopPropagation(); addToCart('${p.id}')">Thêm vào giỏ</button>
                </div>
            </div>
        `;
    });

    // Hiển thị phân trang
    renderPagination(totalPages, list.length);
}

// ============================================
// 3. HIỂN THỊ PHÂN TRANG
// ============================================
function renderPagination(totalPages, totalItems) {
    const container = document.getElementById("paginationContainer");
    container.innerHTML = "";

    if (totalPages <= 1) return;

    // Thông tin trang
    const infoDiv = document.createElement("div");
    infoDiv.style.cssText = "text-align: center; margin: 20px 0; color: #666; font-size: 14px;";
    const startItem = (window.currentPage - 1) * ITEMS_PER_PAGE + 1;
    const endItem = Math.min(window.currentPage * ITEMS_PER_PAGE, totalItems);
    infoDiv.innerHTML = `Hiển thị ${startItem}-${endItem} trong ${totalItems} sản phẩm`;
    container.appendChild(infoDiv);

    // Nút phân trang
    const paginationDiv = document.createElement("div");
    paginationDiv.style.cssText = "display: flex; justify-content: center; gap: 8px; flex-wrap: wrap; margin: 20px 0;";

    // Nút Previous
    if (window.currentPage > 1) {
        const prevBtn = document.createElement("button");
        prevBtn.innerHTML = "← Trước";
        prevBtn.style.cssText = "padding: 8px 16px; background: #0984e3; color: white; border: none; border-radius: 6px; cursor: pointer;";
        prevBtn.onclick = () => {
            window.currentPage--;
            window.scrollTo({ top: 0, behavior: "smooth" });
            renderProducts(window.filteredProducts);
        };
        paginationDiv.appendChild(prevBtn);
    }

    // Các nút số trang
    let startPage = Math.max(1, window.currentPage - 2);
    let endPage = Math.min(totalPages, window.currentPage + 2);

    if (startPage > 1) {
        const firstBtn = createPageButton(1, totalPages);
        paginationDiv.appendChild(firstBtn);
        if (startPage > 2) {
            const dots = document.createElement("span");
            dots.innerHTML = "...";
            dots.style.cssText = "padding: 8px 8px; color: #999;";
            paginationDiv.appendChild(dots);
        }
    }

    for (let i = startPage; i <= endPage; i++) {
        const btn = createPageButton(i, totalPages);
        paginationDiv.appendChild(btn);
    }

    if (endPage < totalPages) {
        if (endPage < totalPages - 1) {
            const dots = document.createElement("span");
            dots.innerHTML = "...";
            dots.style.cssText = "padding: 8px 8px; color: #999;";
            paginationDiv.appendChild(dots);
        }
        const lastBtn = createPageButton(totalPages, totalPages);
        paginationDiv.appendChild(lastBtn);
    }

    // Nút Next
    if (window.currentPage < totalPages) {
        const nextBtn = document.createElement("button");
        nextBtn.innerHTML = "Sau →";
        nextBtn.style.cssText = "padding: 8px 16px; background: #0984e3; color: white; border: none; border-radius: 6px; cursor: pointer;";
        nextBtn.onclick = () => {
            window.currentPage++;
            window.scrollTo({ top: 0, behavior: "smooth" });
            renderProducts(window.filteredProducts);
        };
        paginationDiv.appendChild(nextBtn);
    }

    container.appendChild(paginationDiv);
}

// ============================================
// HỖ TRỢ: TẠO NÚT TRANG
// ============================================
function createPageButton(pageNum, totalPages) {
    const btn = document.createElement("button");
    btn.innerHTML = pageNum;
    btn.style.cssText = `
        padding: 8px 12px;
        border: 1px solid #ccc;
        background: ${window.currentPage === pageNum ? "#0984e3" : "white"};
        color: ${window.currentPage === pageNum ? "white" : "#333"};
        border-radius: 6px;
        cursor: pointer;
        font-weight: ${window.currentPage === pageNum ? "bold" : "normal"};
    `;
    btn.onclick = () => {
        window.currentPage = pageNum;
        window.scrollTo({ top: 0, behavior: "smooth" });
        renderProducts(window.filteredProducts);
    };
    return btn;
}

// ============================================
// 4. LỌC VÀ TÌM KIẾM (CHỈ KHI BẤM OK)
// ============================================
function initFilterBar() {
    const categoryFilter = document.getElementById("categoryFilter");
    const searchInput = document.getElementById("searchInput");
    const searchBtn = document.getElementById("searchBtn");

    function updateFilter() {
        let list = window.allProducts || [];
        const categorySelect = categoryFilter.value;
        const keyword = searchInput.value.toLowerCase().trim();

        console.log("Category chọn:", categorySelect); // DEBUG
        console.log("Keyword tìm kiếm:", keyword); // DEBUG
        console.log("Tất cả sản phẩm:", list); // DEBUG

        // Lọc theo danh mục
        if (categorySelect !== "all") {
            list = list.filter(p => {
                const productCategory = (p.category || "sach").toLowerCase().trim();
                return productCategory === categorySelect;
            });
        }

        console.log("Sau khi lọc danh mục:", list); // DEBUG

        // Lọc theo tên (tìm kiếm)
        if (keyword !== "") {
            list = list.filter(p => p.title.toLowerCase().includes(keyword));
        }

        console.log("Kết quả cuối cùng:", list); // DEBUG

        // Lưu kết quả lọc
        window.filteredProducts = list;
        window.currentPage = 1; // Reset về trang 1
        window.hasSearched = true;

        // Render sản phẩm
        renderProducts(list);
    }

    if (searchBtn) searchBtn.addEventListener("click", updateFilter);
    if (searchInput) searchInput.addEventListener("keyup", (e) => {
        if (e.key === "Enter") updateFilter();
    });

    // Cho chỗ khác (applyFilterFromUrl) gọi lại được
    window.updateFilterProducts = updateFilter;

    // Thử áp dụng filter từ URL nếu đã có data
    applyFilterFromUrl();
}

function openDetail(id) {
    window.location.href = `product_detail.html?id=${id}`;
}

// ============================================
// 5. TRANG CHI TIẾT (product_detail.html)
// ============================================
async function loadProductDetail() {
    const params = new URLSearchParams(window.location.search);
    const id = params.get("id");

    if (!id) return;

    try {
        const response = await fetch(`${BASE_URL}/api/products/${id}`);

        if (!response.ok) throw new Error("Không tìm thấy sản phẩm");

        const p = await response.json();

        // Hiển thị thông tin lên HTML
        const imgEl = document.getElementById("productImage");
        if (imgEl) imgEl.src = p.image ? `assets/${p.image}` : DEFAULT_IMAGE;

        setText("productTitle", p.name);
        setText("productPrice", p.price.toLocaleString('vi-VN') + "đ");
        setText("productCategory", (p.category || "book").toUpperCase());
        setText("productDescription", p.description || "Mô tả sản phẩm đang được cập nhật...");

        // Gắn sự kiện cho các nút
        const btnAdd = document.getElementById("addToCartBtn");
        if (btnAdd) btnAdd.onclick = () => addToCart(p.id);

        const btnRent = document.getElementById("rentBookBtn");
        if (btnRent) btnRent.onclick = () => rentBook(p);

    } catch (error) {
        console.error("Lỗi tải chi tiết:", error);
        document.body.innerHTML = "<h3 style='text-align:center; margin-top:50px'>Không tìm thấy sản phẩm này!</h3>";
    }
}

// Hàm hỗ trợ gán text an toàn
function setText(id, text) {
    const el = document.getElementById(id);
    if (el) el.innerText = text;
}

// ============================================
// 6. THÊM VÀO GIỎ HÀNG (GỌI API BACKEND)
// ============================================
async function addToCart(productId) {
    // 1. Kiểm tra đăng nhập từ LocalStorage
    const userStr = localStorage.getItem("currentUser");
    if (!userStr) {
        alert("Vui lòng Đăng nhập để mua hàng!");
        window.location.href = "login.html";
        return;
    }

    const user = JSON.parse(userStr);
    const userId = user.id;

    // 2. Gọi API Backend
    try {
        const response = await fetch(`${BASE_URL}/api/cart/add`, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
                userId: userId,
                productId: productId,
                quantity: 1
            })
        });

        if (response.ok) {
            alert("✅ Đã thêm sản phẩm vào giỏ hàng!");
        } else {
            const text = await response.text();
            alert("❌ Lỗi: " + text);
        }
    } catch (error) {
        console.error("Lỗi thêm giỏ hàng:", error);
        alert("Không thể kết nối đến Server.");
    }
}

// ============================================
// 7. THUÊ SÁCH
// ============================================
async function rentBook(product) {
    const userStr = localStorage.getItem("currentUser");
    if (!userStr) {
        alert("Bạn phải đăng nhập trước!");
        return window.location.href = "login.html";
    }

    const user = JSON.parse(userStr);

    // Nhập số ngày
    const input = prompt("Nhập số ngày bạn muốn thuê (Tối đa 20 ngày):", 7);
    if (!input) return;

    const days = parseInt(input);

    // 1. Kiểm tra hợp lệ
    if (isNaN(days) || days <= 0) {
        alert("❌ Số ngày không hợp lệ!");
        return;
    }
    if (days > 20) {
        alert("❌ Quy định: Bạn chỉ được thuê tối đa 20 ngày thôi!");
        return;
    }

    // 2. Tính tiền
    const price = product.price || 0;
    const pricePerDay = price * 0.05;
    const totalEstimate = pricePerDay * days;

    const confirmMsg = `XÁC NHẬN THUÊ SÁCH:\n` +
        `- Sách: ${product.name || product.title}\n` +
        `- Giá gốc: ${price.toLocaleString()}đ\n` +
        `- Thời gian: ${days} ngày\n` +
        `--------------------------------\n` +
        `💰 TỔNG TIỀN THUÊ: ${totalEstimate.toLocaleString()}đ\n\n` +
        `Bạn có đồng ý thuê không?`;

    if (!confirm(confirmMsg)) return;

    // 3. Gửi về Backend
    const bookId = product.id || product;

    const rentalRequest = {
        userId: user.id,
        bookId: bookId,
        days: days
    };

    try {
        const res = await fetch(`${BASE_URL}/api/rent/create`, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(rentalRequest)
        });

        if (res.ok) {
            const message = await res.text();
            alert("✅ " + message);
        } else {
            const errorText = await res.text();
            alert("❌ Thuê thất bại: " + errorText);
        }
    } catch (e) {
        console.error(e);
        alert("Lỗi kết nối!");
    }
}
