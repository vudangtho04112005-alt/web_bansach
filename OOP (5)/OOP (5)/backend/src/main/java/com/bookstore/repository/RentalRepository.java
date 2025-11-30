package com.bookstore.repository;

import com.bookstore.entity.Rental;
import com.bookstore.entity.User;
import com.bookstore.entity.Product;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface RentalRepository extends JpaRepository<Rental, Long> {

    // Kiểm tra user đang thuê 1 quyển cụ thể hay chưa
    boolean existsByUserAndProductAndActualReturnDateIsNull(User user, Product product);

    // Danh sách đang thuê (chưa trả) của 1 user
    List<Rental> findByUserAndActualReturnDateIsNull(User user);

    // Toàn bộ lịch sử thuê của 1 user
    List<Rental> findByUser(User user);
}
