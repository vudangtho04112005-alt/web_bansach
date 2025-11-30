package com.bookstore.service;

import com.bookstore.dto.AddToCartRequest;
import com.bookstore.entity.Cart;

// Trong file CartService.java
public interface CartService {
    Cart addToCart(AddToCartRequest request);
    Cart getCartByUserId(Long userId);
    
    // --- THÊM 2 DÒNG NÀY ---
    void removeFromCart(Long cartItemId);
    Cart updateQuantity(Long cartItemId, int quantity);
}