package com.example.server.entities;


import jakarta.persistence.*;
import lombok.*;
import java.math.BigDecimal;
import java.time.LocalDateTime;

@Entity
@Table(name = "products")
@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class Product {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private String title;

    @Column(columnDefinition = "TEXT")
    private String description;

    private String category;

    private BigDecimal price;

    @Column(nullable = false)
    private String imageUrl;

    private boolean isOrganic;

    @Lob
    @Column(columnDefinition = "LONGTEXT")
    private String availableWeights;   // JSON string ["250g","500g"]

    private LocalDateTime createdAt = LocalDateTime.now();
}
