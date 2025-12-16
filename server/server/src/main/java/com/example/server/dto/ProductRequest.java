package com.example.server.dto;



import java.math.BigDecimal;

import lombok.Data;

@Data
public class ProductRequest {
    private String title;
    private String description;
    private String category;
    private BigDecimal price;
    private String imageUrl;
    private boolean isOrganic;
    private String availableWeights; // JSON
}
