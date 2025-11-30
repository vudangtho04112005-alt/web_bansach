package com.bookstore.dto;

import lombok.Data;

@Data
public class AddToCartRequest {
    private Long userId;       // ID người dùng
    private String productId;  // ID sách (Lưu ý: Product.java của bạn ID là String)
    private int quantity;      // Số lượng
}