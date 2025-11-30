package com.bookstore.admin.controller;

import com.bookstore.admin.dto.AdminUserDTO;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.Arrays;
import java.util.List;

@RestController
@RequestMapping("/api/admin/users")
@CrossOrigin
public class AdminUserController {

    @GetMapping
    public ResponseEntity<List<AdminUserDTO>> getAll() {
        List<AdminUserDTO> list = Arrays.asList(
                new AdminUserDTO("U01", "Nguyễn Văn A", "a@gmail.com", "USER"),
                new AdminUserDTO("U02", "Trần Thị B", "b@gmail.com", "USER"),
                new AdminUserDTO("AD01", "Admin", "admin@shop.com", "ADMIN")
        );
        return ResponseEntity.ok(list);
    }
}
