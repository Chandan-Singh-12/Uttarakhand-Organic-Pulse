package com.example.server.service;

import java.io.IOException;
import java.math.BigDecimal;
import java.nio.file.Files;
import java.nio.file.Path;
import java.nio.file.Paths;
import java.util.Arrays;
import java.util.List;

import org.springframework.stereotype.Service;
import org.springframework.web.multipart.MultipartFile;

import com.example.server.dto.ProductRequest;
import com.example.server.entities.Product;
import com.example.server.repository.ProductRepository;
import com.fasterxml.jackson.databind.ObjectMapper;

import lombok.RequiredArgsConstructor;

@Service
@RequiredArgsConstructor
public class ProductService {

    private final ProductRepository productRepo;
    private final ObjectMapper objectMapper;

    // ------------------- GET -------------------

    public List<Product> getAll(String category, String search) {
        if (category != null)
            return productRepo.findByCategory(category);

        if (search != null)
            return productRepo.searchProducts(search.toLowerCase());

        return productRepo.findAll();
    }

    public Product getById(Long id) {
        return productRepo.findById(id)
                .orElseThrow(() -> new RuntimeException("Product not found"));
    }

    // ------------------- CREATE (JSON) -------------------

    public Product create(ProductRequest req) {

        String weightsJson = "[]";

        try {
            if (req.getAvailableWeights() != null) {
                List<String> list =
                        Arrays.stream(req.getAvailableWeights().split(","))
                                .map(String::trim)
                                .toList();

                weightsJson = objectMapper.writeValueAsString(list);
            }
        } catch (Exception e) {
            e.printStackTrace();
        }

        Product p = Product.builder()
                .title(req.getTitle())
                .description(req.getDescription())
                .category(req.getCategory())
                .price(req.getPrice())
                .imageUrl(req.getImageUrl())
                .isOrganic(req.isOrganic())
                .availableWeights(weightsJson)
                .build();

        return productRepo.save(p);
    }

    // ------------------- CREATE (IMAGE) -------------------

    public Product createWithImage(
            String title,
            String description,
            String category,
            BigDecimal price,
            String availableWeights,
            boolean isOrganic,
            MultipartFile image
    ) throws IOException {

        // Save image
        String fileName = System.currentTimeMillis() + "_" + image.getOriginalFilename();
        Path uploadPath = Paths.get("uploads/products");

        if (!Files.exists(uploadPath)) {
            Files.createDirectories(uploadPath);
        }

        Files.copy(image.getInputStream(), uploadPath.resolve(fileName));

        // Convert weights to JSON
        String weightsJson = objectMapper.writeValueAsString(
                Arrays.stream(availableWeights.split(","))
                        .map(String::trim)
                        .toList()
        );

        Product product = Product.builder()
                .title(title)
                .description(description)
                .category(category)
                .price(price)
                .availableWeights(weightsJson)
                .isOrganic(isOrganic)
                .imageUrl("/uploads/products/" + fileName)
                .build();

        return productRepo.save(product);
    }

    // ------------------- UPDATE -------------------

    public Product update(Long id, ProductRequest req) {
        Product p = getById(id);

        String weightsJson = "[]";
        try {
            if (req.getAvailableWeights() != null && !req.getAvailableWeights().isEmpty()) {
                weightsJson = objectMapper.writeValueAsString(
                        List.of(req.getAvailableWeights().split(","))
                );
            }
        } catch (Exception e) {
            e.printStackTrace();
        }

        p.setTitle(req.getTitle());
        p.setDescription(req.getDescription());
        p.setCategory(req.getCategory());
        p.setPrice(req.getPrice());
        p.setImageUrl(req.getImageUrl());
        p.setOrganic(req.isOrganic());
        p.setAvailableWeights(weightsJson);

        return productRepo.save(p);
    }

    // ------------------- DELETE -------------------

    public void delete(Long id) {
        productRepo.deleteById(id);
    }
}
