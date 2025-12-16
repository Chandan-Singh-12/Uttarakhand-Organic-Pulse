package com.example.server.dto;

import java.util.List;

import com.example.server.entities.Order;

import lombok.Data;

@Data
public class OrderRequest {

    private List<OrderItemRequest> items;

    private Order.PaymentType paymentType;

    private String shippingAddress;

    @Data
    public static class OrderItemRequest {
        private Long productId;
        private String selectedWeight;
        private int quantity;
    }
}
