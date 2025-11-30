package com.bookstore.admin.controller;

import com.bookstore.admin.dto.AdminOrderDTO;
import com.bookstore.admin.dto.AdminOrderItemDTO;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.Arrays;
import java.util.List;

@RestController
@RequestMapping("/api/admin/orders")
@CrossOrigin
public class AdminOrderController {

    @GetMapping
    public ResponseEntity<List<AdminOrderDTO>> getAll() {
        List<AdminOrderDTO> list = Arrays.asList(
                new AdminOrderDTO(
                        "DH001",
                        "Nguyễn Văn A",
                        250000,
                        "2025-01-10",
                        "completed",
                        Arrays.asList(
                                new AdminOrderItemDTO("Sách tư duy A", 1, 120000),
                                new AdminOrderItemDTO("Bút bi Thiên Long", 10, 13000)
                        )
                ),
                new AdminOrderDTO(
                        "DH002",
                        "Trần Thị B",
                        180000,
                        "2025-01-11",
                        "pending",
                        Arrays.asList(
                                new AdminOrderItemDTO("Sách khoa học B", 1, 180000)
                        )
                )
        );
        return ResponseEntity.ok(list);
    }
}
