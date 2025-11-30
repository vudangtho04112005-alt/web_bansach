package com.bookstore.service.impl;

import com.bookstore.dto.AddToCartRequest;
import com.bookstore.entity.*;
import com.bookstore.repository.*;
import com.bookstore.service.CartService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.Optional;

@Service
public class CartServiceImpl implements CartService {

    @Autowired
    private CartRepository cartRepository;

    @Autowired
    private CartItemRepository cartItemRepository; // Để xóa và sửa từng món

    @Autowired
    private UserRepository userRepository;

    @Autowired
    private ProductRepository productRepository;

    // ==================================================
    // 1. THÊM VÀO GIỎ HÀNG
    // ==================================================
    @Override
    public Cart addToCart(AddToCartRequest request) {
        // Tìm User
        User user = userRepository.findById(request.getUserId())
                .orElseThrow(() -> new RuntimeException("User not found"));

        // Tìm Sản phẩm
        Product product = productRepository.findById(request.getProductId())
                .orElseThrow(() -> new RuntimeException("Product not found"));

        // Tìm Giỏ hàng của User (Nếu chưa có thì tạo mới)
        Cart cart = cartRepository.findByUser(user).orElse(new Cart());
        if (cart.getUser() == null) {
            cart.setUser(user);
        }

        // Kiểm tra xem sản phẩm này đã có trong giỏ chưa?
        Optional<CartItem> existingItem = cart.getItems().stream()
                .filter(item -> item.getProduct().getId().equals(product.getId()))
                .findFirst();

        if (existingItem.isPresent()) {
            // Nếu có rồi -> Cộng dồn số lượng
            CartItem item = existingItem.get();
            item.setQuantity(item.getQuantity() + request.getQuantity());
        } else {
            // Nếu chưa có -> Tạo dòng mới
            CartItem newItem = new CartItem();
            newItem.setCart(cart);
            newItem.setProduct(product);
            newItem.setQuantity(request.getQuantity());
            cart.getItems().add(newItem);
        }

        return cartRepository.save(cart);
    }

    // ==================================================
    // 2. LẤY GIỎ HÀNG CỦA USER
    // ==================================================
    @Override
    public Cart getCartByUserId(Long userId) {
        User user = userRepository.findById(userId)
                .orElseThrow(() -> new RuntimeException("User not found"));
        
        // Trả về giỏ hàng (nếu không có thì trả về giỏ rỗng mới tạo)
        return cartRepository.findByUser(user).orElse(new Cart());
    }

    // ==================================================
    // 3. XÓA SẢN PHẨM KHỎI GIỎ (Mới thêm)
    // ==================================================
    @Override
    public void removeFromCart(Long cartItemId) {
        if (cartItemRepository.existsById(cartItemId)) {
            cartItemRepository.deleteById(cartItemId);
        } else {
            throw new RuntimeException("Mục giỏ hàng không tồn tại");
        }
    }

    // ==================================================
    // 4. CẬP NHẬT SỐ LƯỢNG (Mới thêm)
    // ==================================================
    @Override
    public Cart updateQuantity(Long cartItemId, int quantity) {
        CartItem item = cartItemRepository.findById(cartItemId)
                .orElseThrow(() -> new RuntimeException("Mục giỏ hàng không tồn tại"));

        item.setQuantity(quantity);
        cartItemRepository.save(item);

        return item.getCart(); // Trả về giỏ hàng cha để cập nhật giao diện
    }
}