package com.bookstore.admin.controller;

import com.bookstore.admin.dto.AdminProductDTO;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.Arrays;
import java.util.List;

@RestController
@RequestMapping("/api/admin/products")
@CrossOrigin
public class AdminProductController {

    // TẠM: data fake, sau này lấy từ DB
    @GetMapping
    public ResponseEntity<List<AdminProductDTO>> getAll() {
        List<AdminProductDTO> list = Arrays.asList(
                new AdminProductDTO("1", "Sách tư duy A", 120000, "Sách bán", "../assets/abc.png"),
                new AdminProductDTO("2", "Sách khoa học B", 135000, "Sách bán", "../assets/abc.png"),
                new AdminProductDTO("3", "Bút bi Thiên Long", 5000, "Văn phòng phẩm", "../assets/abc.png")
        );
        return ResponseEntity.ok(list);
    }

    // Tạo sản phẩm (tạm chưa lưu DB)
    @PostMapping
    public ResponseEntity<String> create(@RequestBody AdminProductDTO dto) {
        return ResponseEntity.ok("Tạo sản phẩm (fake) thành công: " + dto.getName());
    }

    // Cập nhật
    @PutMapping("/{id}")
    public ResponseEntity<String> update(@PathVariable String id,
                                         @RequestBody AdminProductDTO dto) {
        return ResponseEntity.ok("Cập nhật sản phẩm " + id + " (fake)");
    }

    // Xóa
    @DeleteMapping("/{id}")
    public ResponseEntity<String> delete(@PathVariable String id) {
        return ResponseEntity.ok("Xóa sản phẩm " + id + " (fake)");
    }
}
