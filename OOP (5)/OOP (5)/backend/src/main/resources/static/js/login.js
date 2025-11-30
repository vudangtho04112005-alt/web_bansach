// js/login.js

const BASE_URL = "http://localhost:8080";

document.addEventListener("DOMContentLoaded", () => {
    // Tự động xóa dữ liệu input khi vào trang login
    const emailInput = document.getElementById("loginEmail");
    const passInput = document.getElementById("loginPassword");
    if (emailInput) emailInput.value = "";
    if (passInput) passInput.value = "";
    
    const loginForm = document.getElementById("loginForm");

    if (loginForm) {
        loginForm.addEventListener("submit", async (e) => {
            e.preventDefault();

            // 1. Lấy dữ liệu từ Form
            // (Đảm bảo ID trong HTML là 'loginEmail' và 'loginPassword')
            const email = document.getElementById("loginEmail").value.trim();
            const password = document.getElementById("loginPassword").value.trim();

            if (!email || !password) {
                alert("Vui lòng nhập đầy đủ thông tin!");
                return;
            }

            // 2. Gọi API Đăng nhập
            try {
                const response = await fetch(`${BASE_URL}/api/auth/login`, {
                    method: "POST",
                    headers: { "Content-Type": "application/json" },
                    body: JSON.stringify({
                        email: email,
                        password: password
                    })
                });

                // 3. Xử lý kết quả
                if (response.ok) {
                    // Backend trả về: { token: "...", userId: 1, role: "USER" }
                    const data = await response.json();

                    // 4. Lưu thông tin quan trọng vào LocalStorage
                    // Các file khác (Cart) sẽ lấy user.id từ đây
                    const userToSave = {
                        id: data.userId,      // QUAN TRỌNG: Backend trả về userId
                        email: email,
                        role: data.role,
                        token: data.token
                    };

                    localStorage.setItem("currentUser", JSON.stringify(userToSave));

                    alert("✅ Đăng nhập thành công!");
                    window.location.href = "index.html"; // Chuyển về trang chủ
                } else {
                    // Nếu lỗi (401, 400...)
                    const errorText = await response.text();
                    alert("❌ Đăng nhập thất bại: " + errorText);
                }
            } catch (error) {
                console.error("Lỗi:", error);
                alert("Không thể kết nối đến Server Backend!");
            }
        });
    }
});