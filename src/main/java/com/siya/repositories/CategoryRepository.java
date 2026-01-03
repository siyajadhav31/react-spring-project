package com.siya.repositories;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;
import com.siya.models.Category;

@Repository
public interface CategoryRepository extends JpaRepository<Category, Long> {
}
