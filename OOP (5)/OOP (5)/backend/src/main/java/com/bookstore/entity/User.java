package com.bookstore.entity; // <--- BẠN ĐANG THIẾU DÒNG NÀY

import jakarta.persistence.*; // <--- VÀ CÁC DÒNG IMPORT NÀY
import lombok.Data;

@Entity
@Table(name = "users")
@Data
public class User {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(name = "full_name") // Ánh xạ vào cột full_name
    private String fullName;

    private String email;
    private String password;
    private String role;
}