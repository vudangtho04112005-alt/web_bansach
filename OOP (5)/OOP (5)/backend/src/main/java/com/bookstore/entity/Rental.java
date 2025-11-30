package com.bookstore.entity;

import jakarta.persistence.*;
import lombok.Data;
import java.time.LocalDate;

@Entity
@Table(name = "rentals")
@Data
public class Rental {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private LocalDate rentDate;
    private LocalDate returnDate;
    private LocalDate actualReturnDate;

    @Column(name = "total_price") // Map vào cột mới tạo
    private Double totalPrice;

    @ManyToOne
    @JoinColumn(name = "product_id") // Liên kết với sách
    private Product product; 

    @ManyToOne
    @JoinColumn(name = "user_id") // Liên kết với user
    private User user;
}