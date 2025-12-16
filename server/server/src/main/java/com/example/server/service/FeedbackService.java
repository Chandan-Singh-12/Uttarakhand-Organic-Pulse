package com.example.server.service;

import java.util.List;

import org.springframework.stereotype.Service;

import com.example.server.dto.FeedbackRequest;
import com.example.server.entities.Feedback;
import com.example.server.entities.Product;
import com.example.server.entities.User;
import com.example.server.repository.FeedbackRepository;
import com.example.server.repository.ProductRepository;

import lombok.RequiredArgsConstructor;

@Service
@RequiredArgsConstructor
public class FeedbackService {

    private final FeedbackRepository feedbackRepo;
    private final ProductRepository productRepo;
    private final AuthService authService; // ✅ get logged-in user

    // ✅ FIXED METHOD
    public Feedback create(FeedbackRequest req) {

        User user = authService.getCurrentUser();

        Product product = null;
        if (req.getProductId() != null) {
            product = productRepo.findById(req.getProductId())
                    .orElseThrow(() -> new RuntimeException("Product not found"));
        }

        Feedback fb = Feedback.builder()
                .user(user)
                .product(product)
                .rating(req.getRating())
                .comment(req.getComment())
                .approved(false)
                .build();

        return feedbackRepo.save(fb);
    }

    public List<Feedback> getAll() {
        return feedbackRepo.findAll();
    }

    public Feedback approveFeedback(Long id, boolean approved) {
        Feedback fb = feedbackRepo.findById(id)
                .orElseThrow(() -> new RuntimeException("Feedback not found"));

        fb.setApproved(approved);
        return feedbackRepo.save(fb);
    }
}
