package com.example.server.controller;

import java.io.IOException;
import java.math.BigDecimal;
import java.util.List;

import org.springframework.http.MediaType;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;

import org.springframework.web.multipart.MultipartFile;

import com.example.server.dto.ProductRequest;
import com.example.server.entities.Product;
import com.example.server.service.ProductService;

import lombok.RequiredArgsConstructor;

@RestController
@RequestMapping("/api/products")
@RequiredArgsConstructor
public class ProductController {

    private final ProductService productService;

    @GetMapping
    public List<Product> getAll(
            @RequestParam(required = false) String category,
            @RequestParam(required = false) String search) {
        return productService.getAll(category, search);
    }

    @GetMapping("/{id}")
    public Product getOne(@PathVariable Long id) {
        return productService.getById(id);
    }

    // ✅ JSON CREATE
    @PostMapping(consumes = MediaType.APPLICATION_JSON_VALUE)
    @PreAuthorize("hasAuthority('ROLE_ADMIN')")
    public Product create(@RequestBody ProductRequest req) {
        return productService.create(req);
    }

    // ✅ IMAGE CREATE
    @PostMapping(consumes = MediaType.MULTIPART_FORM_DATA_VALUE)
    @PreAuthorize("hasAuthority('ROLE_ADMIN')")
    public Product createWithImage(
            @RequestParam String title,
            @RequestParam String description,
            @RequestParam String category,
            @RequestParam BigDecimal price,
            @RequestParam String availableWeights,
            @RequestParam boolean isOrganic,
            @RequestPart MultipartFile image
    ) throws IOException {

        return productService.createWithImage(
                title, description, category,
                price, availableWeights,
                isOrganic, image
        );
    }

    @PutMapping("/{id}")
    @PreAuthorize("hasAuthority('ROLE_ADMIN')")
    public Product update(@PathVariable Long id,
                          @RequestBody ProductRequest req) {
        return productService.update(id, req);
    }

    @DeleteMapping("/{id}")
    @PreAuthorize("hasAuthority('ROLE_ADMIN')")
    public void delete(@PathVariable Long id) {
        productService.delete(id);
    }
}

