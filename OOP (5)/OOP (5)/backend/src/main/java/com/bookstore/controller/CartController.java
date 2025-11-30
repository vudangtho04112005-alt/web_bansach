package com.bookstore.controller;

import com.bookstore.dto.AddToCartRequest;
import com.bookstore.entity.Cart;
import com.bookstore.service.CartService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/cart")
@CrossOrigin(origins = "*") // Cho phép Frontend gọi API thoải mái
public class CartController {

    @Autowired
    private CartService cartService;

    // ============================================================
    // 1. THÊM SẢN PHẨM VÀO GIỎ
    // URL: POST http://localhost:8080/api/cart/add
    // Body: { "userId": 1, "productId": "S01", "quantity": 1 }
    // ============================================================
    @PostMapping("/add")
    public ResponseEntity<?> addToCart(@RequestBody AddToCartRequest request) {
        try {
            Cart updatedCart = cartService.addToCart(request);
            return ResponseEntity.ok(updatedCart);
        } catch (Exception e) {
            return ResponseEntity.badRequest().body("Lỗi thêm giỏ hàng: " + e.getMessage());
        }
    }

    // ============================================================
    // 2. LẤY GIỎ HÀNG CỦA USER
    // URL: GET http://localhost:8080/api/cart/{userId}
    // ============================================================
    @GetMapping("/{userId}")
    public ResponseEntity<?> getCart(@PathVariable Long userId) {
        try {
            Cart cart = cartService.getCartByUserId(userId);
            // Trả về danh sách items để Frontend dễ hiển thị
            return ResponseEntity.ok(cart.getItems());
        } catch (Exception e) {
            return ResponseEntity.badRequest().body("Lỗi tải giỏ hàng: " + e.getMessage());
        }
    }

    // ============================================================
    // 3. XÓA SẢN PHẨM KHỎI GIỎ (Mới)
    // URL: DELETE http://localhost:8080/api/cart/remove/{itemId}
    // ============================================================
    @DeleteMapping("/remove/{itemId}")
    public ResponseEntity<?> removeFromCart(@PathVariable Long itemId) {
        try {
            cartService.removeFromCart(itemId);
            return ResponseEntity.ok("Đã xóa sản phẩm thành công");
        } catch (Exception e) {
            return ResponseEntity.badRequest().body("Lỗi xóa sản phẩm: " + e.getMessage());
        }
    }

    // ============================================================
    // 4. CẬP NHẬT SỐ LƯỢNG (Mới)
    // URL: PUT http://localhost:8080/api/cart/update/{itemId}?qty=5
    // ============================================================
    @PutMapping("/update/{itemId}")
    public ResponseEntity<?> updateQuantity(@PathVariable Long itemId, @RequestParam int qty) {
        try {
            // Nếu số lượng <= 0 thì coi như là xóa
            if (qty <= 0) {
                cartService.removeFromCart(itemId);
                return ResponseEntity.ok("Đã xóa sản phẩm (do số lượng về 0)");
            }
            
            // Cập nhật số lượng mới
            cartService.updateQuantity(itemId, qty);
            return ResponseEntity.ok("Cập nhật số lượng thành công");
            
        } catch (Exception e) {
            return ResponseEntity.badRequest().body("Lỗi cập nhật: " + e.getMessage());
        }
    }
}