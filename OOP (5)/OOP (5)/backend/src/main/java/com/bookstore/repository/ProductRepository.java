package com.bookstore.repository;

import com.bookstore.entity.Product;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;

public interface ProductRepository extends JpaRepository<Product, String> {
    
    // Truy vấn chi tiết sản phẩm với thông tin đầy đủ
    @Query("SELECT new map(" +
           "p.id as id, " +
           "p.name as name, " +
           "p.price as price, " +
           "p.category as category, " +
           "p.image as image" +
           ") FROM Product p WHERE p.id = :id")
    Object getProductDetailById(@Param("id") String id);
}
