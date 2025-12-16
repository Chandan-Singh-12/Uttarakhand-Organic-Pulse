package com.example.server.controller;

import java.util.List;

import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;

import com.example.server.dto.OrderRequest;
import com.example.server.entities.Order;
import com.example.server.service.OrderService;

import lombok.RequiredArgsConstructor;

@RestController
@RequestMapping("/api/orders")
@RequiredArgsConstructor
public class OrderController {

    private final OrderService orderService;

    // ✅ USER creates order
    @PostMapping
    @PreAuthorize("hasAuthority('ROLE_USER')")
    public Order create(@RequestBody OrderRequest req) {
        return orderService.createOrder(req);
    }

    // ✅ ADMIN sees all | USER sees own
    @GetMapping
    @PreAuthorize("hasAnyAuthority('ROLE_USER','ROLE_ADMIN')")
    public List<Order> getOrders() {
        return orderService.getOrders();
    }

    // ✅ ADMIN or OWNER
    @GetMapping("/{id}")
    @PreAuthorize("hasAnyAuthority('ROLE_USER','ROLE_ADMIN')")
    public Order getById(@PathVariable Long id) {
        return orderService.getOrderById(id);
    }

    // ✅ ADMIN updates order status
    @PutMapping("/{id}/status")
    @PreAuthorize("hasAuthority('ROLE_ADMIN')")
    public Order updateStatus(
            @PathVariable Long id,
            @RequestParam String status) {

        return orderService.updateOrderStatus(id, status);
    }
}
