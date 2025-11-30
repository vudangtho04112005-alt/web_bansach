package com.bookstore.dto;

import lombok.Data;
import java.time.LocalDate;

@Data
public class RentalDTO {

    private Long id;

    // lưu dưới dạng String cho dễ, giống "1" và "S08"
    private String userId;
    private String bookId;

    private String bookName;
    private String image;

    private Integer days;
    private Double totalPrice;

    private LocalDate rentDate;
    private LocalDate returnDate;
    private LocalDate actualReturnDate;

    // có thể thêm status nếu bạn dùng
    private String status;
}
