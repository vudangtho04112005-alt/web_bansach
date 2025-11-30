package com.bookstore.admin.controller;

import com.bookstore.admin.dto.AdminDashboardStatsDTO;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/admin/dashboard")
@CrossOrigin
public class AdminDashboardController {

    @GetMapping
    public ResponseEntity<AdminDashboardStatsDTO> getStats() {
        // TẠM: dữ liệu fake, sau này tính từ DB
        AdminDashboardStatsDTO stats = new AdminDashboardStatsDTO(
                10,      // totalProducts
                25,      // totalOrders
                1250000, // totalRevenue
                5        // totalRentals
        );
        return ResponseEntity.ok(stats);
    }
}
