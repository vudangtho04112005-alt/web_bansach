package com.bookstore.entity;

import jakarta.persistence.*;
import lombok.Data;

@Entity
@Table(name = "Sach") // 1. Sửa tên bảng thành "Sach" (đúng như trong MySQL)
@Data
public class Product {

    @Id
    @Column(name = "MaSach") // 2. Ánh xạ id -> MaSach
    private String id;

    @Column(name = "TenSach") // 3. Ánh xạ name -> TenSach
    private String name;

    @Column(name = "Gia") // 4. Ánh xạ price -> Gia
    private double price;

    @Column(name = "MaLoaiSach") // 5. Ánh xạ category -> MaLoaiSach (Dùng tạm cột này)
    private String category;

    // Lưu ý: Database bảng Sach của bạn chưa có cột ảnh.
    // Nếu bạn chưa chạy lệnh ALTER TABLE thêm cột, hãy tạm thời bỏ qua dòng dưới 
    // hoặc để nó trả về null (Frontend sẽ tự hiện ảnh mặc định).
    @Column(name = "HinhAnh") 
    private String image; 
}