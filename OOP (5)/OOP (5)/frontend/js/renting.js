// js/renting.js

// 1. KHAI BÁO BASE_URL
const BASE_URL = "http://localhost:8080";

document.addEventListener("DOMContentLoaded", () => {
    loadRentingList();
});

// ============================================
// HÀM TẢI DANH SÁCH THUÊ
// ============================================
async function loadRentingList() {
    const listContainer = document.getElementById("rentingList");
    
    // 2. Kiểm tra đăng nhập
    const userStr = localStorage.getItem("currentUser");
    if (!userStr) {
        listContainer.innerHTML = "<p style='text-align:center; padding:20px'>Vui lòng đăng nhập để xem sách đang thuê.</p>";
        return;
    }
    const user = JSON.parse(userStr);

    try {
        // 3. Gọi API lấy dữ liệu
        const response = await fetch(`${BASE_URL}/api/rent/list/${user.id}`);
        
        if (!response.ok) {
            throw new Error("Lỗi tải danh sách thuê");
        }

        const rentals = await response.json();

        // 4. Nếu chưa thuê gì
        if (!rentals || rentals.length === 0) {
            listContainer.innerHTML = "<p style='text-align:center; padding:20px'>Bạn chưa thuê cuốn sách nào.</p>";
            return;
        }

        // 5. Vẽ danh sách (Đã cập nhật hiển thị Tên và Ảnh)
        let html = "";
        rentals.forEach(r => {
            // Xử lý đường dẫn ảnh: Nếu có ảnh thì thêm assets/, nếu null thì dùng ảnh mặc định
            const imgPath = r.bookImage ? `assets/${r.bookImage}` : "assets/abc.png";
            
            // Xử lý tên sách: Nếu null (do dữ liệu cũ) thì hiện mã tạm
            const displayName = r.bookName || `Mã sách: ${r.bookId}`;

            html += `
                <div class="list-item" style="display: flex; align-items: center; padding: 15px; border-bottom: 1px solid #eee;">
                    <img src="${imgPath}" 
                         class="list-img" 
                         onerror="this.src='assets/abc.png'"
                         style="width: 60px; height: 80px; object-fit: cover; border-radius: 4px; margin-right: 15px; border: 1px solid #ddd;"
                    >
                    
                    <div class="item-info" style="flex: 1;">
                        <h3 class="item-title" style="font-size: 16px; margin: 0 0 5px 0;">${displayName}</h3>
                        
                        <p style="font-size: 12px; color: gray; margin: 0;">Mã: ${r.bookId}</p>
                        
                        <p class="item-sub" style="margin-top: 5px; color: #0984e3; font-weight: 500;">
                            Thời gian thuê: ${r.days} ngày
                        </p>
                    </div>
                    
                    <div class="item-right" style="display: flex; gap: 10px; align-items: center;">
                        <span class="status renting" style="background: #3498db; color: white; padding: 5px 10px; border-radius: 4px; font-size: 12px;">Đang thuê</span>
                        
                        <button onclick="cancelRental(${r.id})" 
                                style="background: #ff4d4f; color: white; border: none; padding: 6px 12px; border-radius: 4px; cursor: pointer; transition: 0.2s;">
                            Trả sách
                        </button>
                    </div>
                </div>
            `;
        });
        
        listContainer.innerHTML = html;

    } catch (error) {
        console.error("Lỗi chi tiết:", error);
        listContainer.innerHTML = "<p style='color:red; text-align:center; padding:20px'>Lỗi kết nối Server! Vui lòng kiểm tra lại Backend.</p>";
    }
}

// ============================================
// HÀM HỦY THUÊ (TRẢ SÁCH)
// ============================================
async function cancelRental(rentalId) {
    if (!confirm("Bạn có chắc muốn trả cuốn sách này không?")) return;

    try {
        const res = await fetch(`${BASE_URL}/api/rent/cancel/${rentalId}`, {
            method: "DELETE"
        });

        if (res.ok) {
            alert("✅ Đã trả sách thành công!");
            loadRentingList(); // Tải lại danh sách để xóa dòng vừa trả
        } else {
            const text = await res.text();
            alert("❌ Lỗi: " + text);
        }
    } catch (e) {
        console.error(e);
        alert("Không thể kết nối Server!");
    }
}