// js/auth.js

// Hàm ẩn/hiện mật khẩu
function togglePassword(inputId, iconElement) {
    const input = document.getElementById(inputId);
    
    if (input.type === "password") {
        input.type = "text"; // Hiện pass
        iconElement.textContent = "🙈"; // Đổi icon thành khỉ che mắt (hoặc icon khác tùy ý)
    } else {
        input.type = "password"; // Ẩn pass
        iconElement.textContent = "👁️"; // Đổi lại icon mắt
    }
}