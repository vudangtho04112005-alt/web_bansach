// api.js
const API_BASE = "http://localhost:8080/api";   // backend Spring Boot

// Nếu cần fake API để test giao diện, bật cờ này = true
const USE_FAKE_API = false;

async function apiRequest(method, endpoint, body = null) {
    if (!endpoint.startsWith("/")) {
        endpoint = "/" + endpoint;
    }

    try {
        const res = await fetch(API_BASE + endpoint, {
            method,
            headers: {
                "Content-Type": "application/json"
            },
            body: body ? JSON.stringify(body) : null
        });

        // nếu không phải JSON hoặc lỗi 204
        if (res.status === 204) {
            return { success: true };
        }

        const data = await res.json().catch(() => ({}));

        // chuẩn hóa kết quả: nếu backend không trả success thì tự thêm
        if (data && typeof data.success === "undefined") {
            return {
                success: res.ok,
                ...data
            };
        }

        return data;
    } catch (err) {
        console.error("API ERROR:", err);
        return { success: false, message: "Không kết nối được server!" };
    }
}

// ================== CÁC HÀM TIỆN ÍCH ==================

// Auth
async function apiLogin(email, password) {
    return apiRequest("POST", "/auth/login", { email, password });
}

async function apiRegister(fullName, email, password) {
    return apiRequest("POST", "/auth/register", { fullName, email, password });
}

// Product
async function apiGetAllProducts() {
    return apiRequest("GET", "/products");
}

async function apiGetProductById(id) {
    return apiRequest("GET", `/products/${id}`);
}

// Order (mua)
async function apiCreateOrder(orderDTO) {
    // orderDTO: { userId, total, productIds: ["S01","S02"...] }
    return apiRequest("POST", "/orders", orderDTO);
}

async function apiGetOrderHistory(userId) {
    return apiRequest("GET", `/orders/history/${userId}`);
}

// Rental (thuê)
async function apiRentBook(rentalDTO) {
    // rentalDTO: { userId, bookId, days }
    return apiRequest("POST", "/rent/create", rentalDTO);
}

async function apiGetRenting(userId) {
    return apiRequest("GET", `/rent/list/${userId}`);
}