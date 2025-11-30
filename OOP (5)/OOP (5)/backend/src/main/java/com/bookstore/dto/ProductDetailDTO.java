package com.bookstore.dto;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

/**
 * DTO chi tiết sản phẩm với thông tin đầy đủ
 * (Gồm tác giả, nhà xuất bản, năm xuất bản)
 */
@Data
@NoArgsConstructor
@AllArgsConstructor
public class ProductDetailDTO {
    private String id;              // MaSach
    private String name;            // TenSach
    private double price;           // Gia
    private String category;        // MaLoaiSach
    private String image;           // HinhAnh
    private String author;          // TenTacGia
    private String publisher;       // TenNXB
    private String categoryName;    // TenLoaiSach
    private int publishYear;        // NamXB
}
