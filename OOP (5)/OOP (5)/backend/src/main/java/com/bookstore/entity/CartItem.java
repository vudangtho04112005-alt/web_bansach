package com.bookstore.entity;

import jakarta.persistence.*;
import lombok.Data;
import com.fasterxml.jackson.annotation.JsonIgnore; // 1. Nhớ Import dòng này

@Entity
@Table(name = "cart_items")
@Data
public class CartItem {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @ManyToOne
    @JoinColumn(name = "cart_id")
    @JsonIgnore  // 2. THÊM DÒNG NÀY (Quan trọng nhất)
    private Cart cart; 
    // Tác dụng: Ngắt vòng lặp, không gửi thông tin Cart ngược lại Frontend nữa

    @ManyToOne
    @JoinColumn(name = "product_id")
    private Product product;

    private int quantity;
}