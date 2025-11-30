package com.bookstore.service.impl;

import com.bookstore.dto.ProductDTO;
import com.bookstore.entity.Product;
import com.bookstore.entity.VPP;
import com.bookstore.repository.ProductRepository;
import com.bookstore.repository.VPPRepository;
import com.bookstore.service.ProductService;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.util.ArrayList;
import java.util.List;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
public class ProductServiceImpl implements ProductService {

    private final ProductRepository productRepository;
    private final VPPRepository vppRepository;

    @Override
    public List<ProductDTO> getAllProducts() {
        List<ProductDTO> result = new ArrayList<>();
        
        // Lấy tất cả sách
        List<ProductDTO> sachList = productRepository.findAll().stream()
                .map(p -> new ProductDTO(
                    p.getId(),
                    p.getName(),
                    p.getPrice(),
                    "sach",
                    p.getImage()
                ))
                .collect(Collectors.toList());
        result.addAll(sachList);
        
        // Lấy tất cả VPP
        List<ProductDTO> vppList = vppRepository.findAll().stream()
                .map(v -> new ProductDTO(
                    v.getId(),
                    v.getName(),
                    v.getPrice(),
                    "vpp",
                    v.getImage()
                ))
                .collect(Collectors.toList());
        result.addAll(vppList);
        
        return result;
    }

    @Override
    public ProductDTO getProductById(String id) {
        // Tìm trong sách trước
        Product product = productRepository.findById(id).orElse(null);
        if (product != null) {
            return new ProductDTO(
                product.getId(),
                product.getName(),
                product.getPrice(),
                "sach",
                product.getImage()
            );
        }
        
        // Nếu không tìm thấy, tìm trong VPP
        VPP vpp = vppRepository.findById(id).orElse(null);
        if (vpp != null) {
            return new ProductDTO(
                vpp.getId(),
                vpp.getName(),
                vpp.getPrice(),
                "vpp",
                vpp.getImage()
            );
        }
        
        return null;
    }
}
