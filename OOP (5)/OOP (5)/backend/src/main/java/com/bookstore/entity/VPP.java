package com.bookstore.entity;

import jakarta.persistence.*;
import lombok.Data;

@Entity
@Table(name = "SanPhamVPP")
@Data
public class VPP {

    @Id
    @Column(name = "MaSP")
    private String id;

    @Column(name = "TenSP")
    private String name;

    @Column(name = "GiaBan")
    private double price;

    @Column(name = "MaLoaiSP")
    private String category;

    @Column(name = "HinhAnh")
    private String image;
}
