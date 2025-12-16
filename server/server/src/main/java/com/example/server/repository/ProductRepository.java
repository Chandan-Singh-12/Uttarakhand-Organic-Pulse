package com.example.server.repository;

import java.util.List;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;

import com.example.server.entities.Product;

public interface ProductRepository extends JpaRepository<Product, Long> {
    List<Product> findByCategoryIgnoreCase(String category);
    List<Product> findByCategory(String category);

@Query("SELECT p FROM Product p WHERE LOWER(p.title) LIKE %:search%")
List<Product> searchProducts(@Param("search") String search);

}

