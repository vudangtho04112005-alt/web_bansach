package com.bookstore.service.impl;

import com.bookstore.dto.RentalDTO;
import com.bookstore.entity.Product;
import com.bookstore.entity.Rental;
import com.bookstore.entity.User;
import com.bookstore.repository.ProductRepository;
import com.bookstore.repository.RentalRepository;
import com.bookstore.repository.UserRepository;
import com.bookstore.service.RentalService;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.time.LocalDate;
import java.util.List;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
public class RentalServiceImpl implements RentalService {

    private final RentalRepository rentalRepository;
    private final UserRepository userRepository;
    private final ProductRepository productRepository;

    // ===========================================================
    // 1. Thuê sách
    // ===========================================================
    @Override
    public String rentBook(RentalDTO request) {
        // userId trong DTO là String, chuyển sang Long
        Long userId = Long.valueOf(request.getUserId());
        // id sách là String (S01, S08...)
        String bookId = request.getBookId();

        // Lấy user
        User user = userRepository.findById(userId)
                .orElseThrow(() -> new RuntimeException("Không tìm thấy user"));

        // Lấy sách
        Product product = productRepository.findById(bookId)
                .orElseThrow(() -> new RuntimeException("Không tìm thấy sách"));

        // Đang thuê cuốn này rồi => không cho thuê trùng
        boolean exists = rentalRepository
                .existsByUserAndProductAndActualReturnDateIsNull(user, product);
        if (exists) {
            return "Bạn đang thuê sách này rồi, không thể thuê trùng.";
        }

        // Số ngày thuê
        int days = (request.getDays() == null || request.getDays() <= 0)
                ? 1
                : request.getDays();

        LocalDate today = LocalDate.now();

        Rental rental = new Rental();
        rental.setUser(user);
        rental.setProduct(product);
        rental.setRentDate(today);
        rental.setReturnDate(today.plusDays(days));
        rental.setActualReturnDate(null);

        // 💰 TÍNH TIỀN THUÊ: 5% giá sách / ngày
        double price = product.getPrice();
        double pricePerDay = price * 0.05;
        double totalPrice = pricePerDay * days;

        rental.setTotalPrice(totalPrice);

        rentalRepository.save(rental);

        return String.format("Thuê sách thành công. Tổng tiền thuê: %,.0fđ", totalPrice);
    }

    // ===========================================================
    // 2. Danh sách đang thuê (chưa trả) của user
    // ===========================================================
    @Override
    public List<RentalDTO> getRenting(String userIdStr) {
        Long userId = Long.valueOf(userIdStr);

        User user = userRepository.findById(userId)
                .orElseThrow(() -> new RuntimeException("Không tìm thấy user"));

        return rentalRepository.findByUserAndActualReturnDateIsNull(user)
                .stream()
                .map(this::toDTO)
                .collect(Collectors.toList());
    }

    // ===========================================================
    // 3. Hủy thuê
    // ===========================================================
    @Override
    public void cancelRental(Long rentalId) {
        rentalRepository.deleteById(rentalId);
    }

    // ===========================================================
    // 4. (Tuỳ chọn) Lịch sử thuê – cả đã trả và đang thuê
    // Dùng cho phần "Lịch sử giao dịch" nếu muốn
    // ===========================================================
    public List<RentalDTO> getHistory(String userIdStr) {
        Long userId = Long.valueOf(userIdStr);

        User user = userRepository.findById(userId)
                .orElseThrow(() -> new RuntimeException("Không tìm thấy user"));

        return rentalRepository.findByUser(user)
                .stream()
                .map(this::toDTO)
                .collect(Collectors.toList());
    }

    // ===========================================================
    // 5. Convert Entity -> DTO
    // ===========================================================
    private RentalDTO toDTO(Rental rental) {
        RentalDTO dto = new RentalDTO();
        dto.setId(rental.getId());
        dto.setUserId(rental.getUser().getId().toString());
        dto.setBookId(rental.getProduct().getId()); // String
        dto.setBookName(rental.getProduct().getName()); // field bookName trong RentalDTO
        dto.setImage(rental.getProduct().getImage());
        dto.setRentDate(rental.getRentDate());
        dto.setReturnDate(rental.getReturnDate());
        dto.setActualReturnDate(rental.getActualReturnDate());
        dto.setTotalPrice(rental.getTotalPrice()); // tiền thuê để show ở lịch sử giao dịch
        return dto;
    }
}
