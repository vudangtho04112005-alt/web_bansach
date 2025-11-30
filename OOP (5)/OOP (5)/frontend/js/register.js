// js/register.js

const BASE_URL = "http://localhost:8080";

document.addEventListener("DOMContentLoaded", () => {
    // Tự động xóa dữ liệu input khi vào trang register
    const fullNameInput = document.getElementById("fullName");
    const emailInput = document.getElementById("registerEmail");
    const passInput = document.getElementById("password");
    const confirmPassInput = document.getElementById("confirmPassword");
    
    if (fullNameInput) fullNameInput.value = "";
    if (emailInput) emailInput.value = "";
    if (passInput) passInput.value = "";
    if (confirmPassInput) confirmPassInput.value = "";
    
    const registerForm = document.getElementById("registerForm");

    if (registerForm) {
        registerForm.addEventListener("submit", async (e) => {
            e.preventDefault();

            // 1. Lấy dữ liệu (Kiểm tra kỹ ID trong HTML của bạn)
            const fullName = document.getElementById("fullName").value.trim();
            const email = document.getElementById("registerEmail").value.trim();
            const password = document.getElementById("password").value.trim();
            const confirmPassword = document.getElementById("confirmPassword").value.trim();

            if (!fullName || !email || !password) {
                alert("Vui lòng nhập đầy đủ thông tin!");
                return;
            }

            if (password !== confirmPassword) {
                alert("Mật khẩu nhập lại không khớp!");
                return;
            }

            // 2. Gọi API Đăng ký
            try {
                const response = await fetch(`${BASE_URL}/api/auth/register`, {
                    method: "POST",
                    headers: { "Content-Type": "application/json" },
                    body: JSON.stringify({
                        fullName: fullName, // Khớp với RegisterRequest.java
                        email: email,
                        password: password
                    })
                });

                if (response.ok) {
                    alert("✅ Đăng ký thành công! Vui lòng đăng nhập.");
                    window.location.href = "login.html";
                } else {
                    const errorText = await response.text();
                    alert("❌ Đăng ký thất bại: " + errorText);
                }
            } catch (error) {
                console.error("Lỗi:", error);
                alert("Lỗi kết nối Server!");
            }
        });
    }
});