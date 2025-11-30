/**
 * 🔍 HELPER FUNCTIONS FOR DEBUGGING PRODUCT DETAIL
 * 
 * Sử dụng những hàm này trong browser console để debug
 */

// ============================================
// 1. KIỂM TRA DỮ LIỆU PRODUCT
// ============================================
function debugProductLoad() {
    // Lấy ID từ URL
    const params = new URLSearchParams(window.location.search);
    const id = params.get("id");
    
    console.log("🔍 DEBUG PRODUCT DETAIL");
    console.log("========================");
    console.log("📌 Product ID từ URL:", id);
    
    // Kiểm tra các element HTML
    const elements = {
        productImage: document.getElementById("productImage"),
        productTitle: document.getElementById("productTitle"),
        productPrice: document.getElementById("productPrice"),
        productCategory: document.getElementById("productCategory"),
        productYear: document.getElementById("productYear"),
        productAuthor: document.getElementById("productAuthor"),
        productPublisher: document.getElementById("productPublisher"),
        productDescription: document.getElementById("productDescription"),
        addToCartBtn: document.getElementById("addToCartBtn"),
        rentBookBtn: document.getElementById("rentBookBtn")
    };
    
    console.log("🎯 Elements tìm thấy:", Object.keys(elements).filter(k => elements[k]));
    console.log("❌ Elements không tìm thấy:", Object.keys(elements).filter(k => !elements[k]));
}

// ============================================
// 2. TEST API CALL TRỰC TIẾP
// ============================================
async function testProductAPI(id = 'S01') {
    console.log("🌐 Testing API for product:", id);
    
    try {
        const response = await fetch(`http://localhost:8080/api/products/${id}`);
        console.log("📊 Response Status:", response.status);
        
        if (!response.ok) {
            console.error("❌ HTTP Error:", response.status);
            return;
        }
        
        const data = await response.json();
        console.log("✅ API Response:", data);
        
        // Hiển thị thông tin chi tiết
        console.table({
            id: data.id,
            name: data.name,
            price: data.price,
            category: data.category,
            image: data.image,
            author: data.author || "N/A",
            publisher: data.publisher || "N/A"
        });
        
        return data;
    } catch (error) {
        console.error("❌ API Call Error:", error);
    }
}

// ============================================
// 3. TEST DANH SÁCH TẤT CẢ PRODUCTS
// ============================================
async function testAllProducts() {
    console.log("📋 Fetching all products...");
    
    try {
        const response = await fetch("http://localhost:8080/api/products");
        const data = await response.json();
        
        console.log("✅ Total products:", data.length);
        console.table(data);
        
        return data;
    } catch (error) {
        console.error("❌ Error:", error);
    }
}

// ============================================
// 4. KIỂM TRA LOCALSTORAGE
// ============================================
function debugLocalStorage() {
    console.log("💾 LocalStorage Contents:");
    console.table(JSON.parse(JSON.stringify(localStorage)));
    
    const currentUser = localStorage.getItem("currentUser");
    if (currentUser) {
        console.log("👤 Current User:", JSON.parse(currentUser));
    } else {
        console.warn("⚠️ No user logged in");
    }
}

// ============================================
// 5. SIMULATE RENDERING PRODUCT
// ============================================
function simulateProductRender(productData) {
    console.log("🎨 Simulating product render...");
    
    if (!productData) {
        console.error("❌ No product data provided");
        return;
    }
    
    // Cập nhật HTML
    const setText = (id, text) => {
        const el = document.getElementById(id);
        if (el) {
            el.innerText = text;
            console.log("✅ Updated:", id, "=", text);
        } else {
            console.warn("⚠️ Element not found:", id);
        }
    };
    
    setText("productTitle", productData.name || "N/A");
    setText("productPrice", (productData.price || 0).toLocaleString('vi-VN') + "đ");
    setText("productCategory", productData.category || "N/A");
    setText("productDescription", productData.description || "N/A");
    
    // Thông tin mở rộng (nếu có)
    if (productData.publishYear) setText("productYear", productData.publishYear);
    if (productData.author) setText("productAuthor", productData.author);
    if (productData.publisher) setText("productPublisher", productData.publisher);
    
    // Cập nhật ảnh
    const imgEl = document.getElementById("productImage");
    if (imgEl && productData.image) {
        imgEl.src = "assets/" + productData.image;
        console.log("✅ Updated image:", imgEl.src);
    }
    
    console.log("🎉 Product rendered!");
}

// ============================================
// 6. QUICK TEST SEQUENCE
// ============================================
async function fullDebugTest(id = 'S01') {
    console.clear();
    console.log("=" .repeat(50));
    console.log("🔍 FULL DEBUG TEST SEQUENCE");
    console.log("=" .repeat(50));
    
    // 1. Check elements
    debugProductLoad();
    
    // 2. Test API
    const productData = await testProductAPI(id);
    
    // 3. Check localStorage
    debugLocalStorage();
    
    // 4. Simulate render
    if (productData) {
        simulateProductRender(productData);
    }
    
    console.log("=" .repeat(50));
    console.log("✅ Debug test hoàn tất!");
    console.log("=" .repeat(50));
}

// ============================================
// 7. COPY PASTE HELPER
// ============================================
console.log(`
🔍 DEBUGGING HELPERS - RUN THESE IN CONSOLE:

1. Kiểm tra HTML elements:
   debugProductLoad()

2. Test API với ID S01:
   testProductAPI('S01')

3. Thay đổi ID sản phẩm:
   testProductAPI('S02')  // hoặc S03, S04...

4. Lấy tất cả sản phẩm:
   testAllProducts()

5. Kiểm tra localStorage:
   debugLocalStorage()

6. Chạy full debug test:
   fullDebugTest('S01')

7. Sau khi test, render thử:
   simulateProductRender({
     id: 'S01',
     name: 'Tư duy nhanh và chậm',
     price: 150000,
     image: 'anh2.jpg'
   })
`);
