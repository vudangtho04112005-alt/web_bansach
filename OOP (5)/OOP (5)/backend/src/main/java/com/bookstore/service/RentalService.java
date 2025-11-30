package com.bookstore.service;

import com.bookstore.dto.RentalDTO;
import java.util.List;

public interface RentalService {

    // Thuê sách (tính tiền, check trùng)
    String rentBook(RentalDTO request);

    // Danh sách đang thuê (chưa trả)
    List<RentalDTO> getRenting(String userId);

    // Hủy thuê
    void cancelRental(Long rentalId);

    // ⭐ Lịch sử thuê (cả đã thuê xong lẫn đang thuê) – dùng cho Lịch sử giao dịch
    List<RentalDTO> getHistory(String userId);
}
