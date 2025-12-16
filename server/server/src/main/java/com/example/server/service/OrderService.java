package com.example.server.service;

import java.math.BigDecimal;
import java.util.List;
import java.util.stream.Collectors;

import org.springframework.security.access.AccessDeniedException;
import org.springframework.stereotype.Service;

import com.example.server.dto.OrderRequest;
import com.example.server.entities.Order;
import com.example.server.entities.OrderItem;
import com.example.server.entities.Product;
import com.example.server.entities.User;
import com.example.server.repository.OrderRepository;
import com.example.server.repository.ProductRepository;

import lombok.RequiredArgsConstructor;

@Service
@RequiredArgsConstructor
public class OrderService {

    private final OrderRepository orderRepo;
    private final ProductRepository productRepo;
    private final AuthService authService;

    // ✅ USER creates order
    public Order createOrder(OrderRequest req) {

        User user = authService.getCurrentUser();

        List<OrderItem> items = req.getItems().stream().map(item -> {
            Product p = productRepo.findById(item.getProductId())
                    .orElseThrow(() -> new RuntimeException("Product not found"));

            return OrderItem.builder()
                    .product(p)
                    .selectedWeight(item.getSelectedWeight())
                    .quantity(item.getQuantity())
                    .priceAtPurchase(p.getPrice())
                    .build();
        }).collect(Collectors.toList());

        BigDecimal total = items.stream()
                .map(i -> i.getPriceAtPurchase()
                        .multiply(BigDecimal.valueOf(i.getQuantity())))
                .reduce(BigDecimal.ZERO, BigDecimal::add);

        Order order = Order.builder()
                .user(user)
                .paymentType(req.getPaymentType())
                .status(Order.OrderStatus.Pending)
                .totalAmount(total)
                .shippingAddress(req.getShippingAddress())
                .build();

        items.forEach(i -> i.setOrder(order));
        order.setItems(items);

        return orderRepo.save(order);
    }

    // ✅ ADMIN: all | USER: own
    public List<Order> getOrders() {
        User user = authService.getCurrentUser();

        if (user.getRole() == User.Role.ADMIN) {
            return orderRepo.findAll();
        }
        return orderRepo.findByUserId(user.getId());
    }

    // ✅ ADMIN or OWNER
    public Order getOrderById(Long id) {
        Order order = orderRepo.findById(id)
                .orElseThrow(() -> new RuntimeException("Order not found"));

        User user = authService.getCurrentUser();

        if (user.getRole() == User.Role.USER &&
                !order.getUser().getId().equals(user.getId())) {
            throw new AccessDeniedException("Unauthorized access");
        }

        return order;
    }

    // ✅ ADMIN updates status
    public Order updateOrderStatus(Long id, String status) {

        Order order = orderRepo.findById(id)
                .orElseThrow(() -> new RuntimeException("Order not found"));

        order.setStatus(Order.OrderStatus.valueOf(status));
        return orderRepo.save(order);
    }
}
