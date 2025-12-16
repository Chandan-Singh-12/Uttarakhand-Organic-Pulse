package com.example.server.dto;

import lombok.Data;

@Data
public class FeedbackRequest {
    private Long productId;   // nullable
    private int rating;
    private String comment;
}
