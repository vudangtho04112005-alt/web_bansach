package com.bookstore.service.impl; // Phải có dòng này đầu tiên

import com.bookstore.dto.AuthRequest;
import com.bookstore.dto.AuthResponse;
import com.bookstore.dto.RegisterRequest;
import com.bookstore.entity.User;
import com.bookstore.repository.UserRepository;
import com.bookstore.service.AuthService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

@Service // Bắt buộc phải có
public class AuthServiceImpl implements AuthService {

    @Autowired
    private UserRepository userRepository;

    // LOGIC ĐĂNG NHẬP
    @Override
    public AuthResponse login(AuthRequest request) {
        // 1. Tìm user
        User user = userRepository.findByEmail(request.getEmail());

        // 2. Nếu không tìm thấy
        if (user == null) {
            return null; 
        }

        // 3. So sánh mật khẩu
        if (!user.getPassword().equals(request.getPassword())) {
            return null; // Sai mật khẩu
        }

        // 4. Trả về dữ liệu (Không dùng ResponseEntity ở đây)
        String token = "TOKEN-" + user.getId();
        return new AuthResponse(token, user.getId(), user.getRole());
    }

    // LOGIC ĐĂNG KÝ
    @Override
    public String register(RegisterRequest request) {
        if (userRepository.existsByEmail(request.getEmail())) {
            return "Email đã tồn tại!";
        }

        User user = new User();
        user.setFullName(request.getFullName());
        user.setEmail(request.getEmail());
        user.setPassword(request.getPassword());
        user.setRole("USER");

        userRepository.save(user);

        return "Đăng ký thành công!";
    }
}