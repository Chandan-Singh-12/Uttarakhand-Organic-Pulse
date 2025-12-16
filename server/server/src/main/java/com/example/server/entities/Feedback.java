package com.example.server.entities;


import jakarta.persistence.*;
import lombok.*;
import java.time.LocalDateTime;

@Entity
@Table(name = "feedback")
@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class Feedback {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @ManyToOne
    @JoinColumn(name = "user_id")
    private User user;

    // Optional: may be product review or general feedback
    @ManyToOne
    @JoinColumn(name = "product_id", nullable = true)
    private Product product;

    private int rating;

    @Column(columnDefinition = "TEXT")
    private String comment;

    private boolean approved = false;   // only admin approval

    private LocalDateTime createdAt = LocalDateTime.now();
}
