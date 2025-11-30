package com.bookstore.admin.controller;

import com.bookstore.admin.dto.AdminRentalDTO;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.Arrays;
import java.util.List;

@RestController
@RequestMapping("/api/admin/rentals")
@CrossOrigin
public class AdminRentalController {

    @GetMapping
    public ResponseEntity<List<AdminRentalDTO>> getAll() {
        List<AdminRentalDTO> list = Arrays.asList(
                new AdminRentalDTO("1", "Nguyễn Văn A", "Sách: Tư duy nhanh và chậm",
                        "2025-01-05", "2025-01-12", "Đang thuê"),
                new AdminRentalDTO("2", "Trần Thị B", "Sách: Thiền & Tĩnh lặng",
                        "2025-01-09", "2025-01-16", "Đã trả")
        );
        return ResponseEntity.ok(list);
    }
}
