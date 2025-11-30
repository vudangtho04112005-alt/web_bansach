package com.bookstore.controller;

import com.bookstore.dto.RentalDTO;
import com.bookstore.service.RentalService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/rent")
@RequiredArgsConstructor
@CrossOrigin(origins = "*")
public class RentalController {

    private final RentalService rentalService;

    // Thuê sách (JS product_detail gọi)
    @PostMapping("/create")
    public ResponseEntity<String> create(@RequestBody RentalDTO dto) {
        String message = rentalService.rentBook(dto);
        return ResponseEntity.ok(message);
    }

    // ⭐ Sách đang thuê (trang renting.html dùng)
    @GetMapping("/current/{userId}")
    public ResponseEntity<List<RentalDTO>> current(@PathVariable String userId) {
        return ResponseEntity.ok(rentalService.getRenting(userId));
    }

    // ⭐ Lịch sử thuê (trang lịch sử giao dịch dùng)
    @GetMapping("/history/{userId}")
    public ResponseEntity<List<RentalDTO>> history(@PathVariable String userId) {
        return ResponseEntity.ok(rentalService.getHistory(userId));
    }

    // Hủy thuê
    @DeleteMapping("/{id}")
    public ResponseEntity<Void> cancel(@PathVariable Long id) {
        rentalService.cancelRental(id);
        return ResponseEntity.noContent().build();
    }
}
