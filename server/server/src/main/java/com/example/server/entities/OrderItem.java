package com.example.server.entities;

import java.math.BigDecimal;

import jakarta.persistence.*;
import lombok.*;

import com.fasterxml.jackson.annotation.JsonBackReference;

@Entity
@Table(name = "order_items")
@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class OrderItem {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    // LINK TO ORDER
    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "order_id")
    @JsonBackReference
    private Order order;

    // PRODUCT
    @ManyToOne
    @JoinColumn(name = "product_id")
    private Product product;

    private String selectedWeight;

    private int quantity;

    private BigDecimal priceAtPurchase;
}
