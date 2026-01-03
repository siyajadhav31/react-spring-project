package com.siya.services;

import java.util.List;

import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.stereotype.Service;

import com.siya.models.Category;
import com.siya.repositories.CategoryRepository;
import com.siya.responsewrapper.MyResponseWrapper;

@Service
public class CategoryService {

    private final CategoryRepository categoryRepository;

    public CategoryService(CategoryRepository categoryRepository) {
        this.categoryRepository = categoryRepository;
    }

    private ResponseEntity<MyResponseWrapper> universalResponse(String message, Object data, HttpStatus status) {
        return new ResponseEntity<>(new MyResponseWrapper(
                status.is2xxSuccessful() ? "success" : "error",
                message,
                data
        ), status);
    }

    public ResponseEntity<MyResponseWrapper> getAllCategories() {
        try {
            List<Category> categories = categoryRepository.findAll();
            return universalResponse("All Categories", categories, HttpStatus.OK);
        } catch (Exception e) {
            return universalResponse("Server Error: " + e.getMessage(), null, HttpStatus.INTERNAL_SERVER_ERROR);
        }
    }

    public ResponseEntity<MyResponseWrapper> getCategoryById(Long id) {
        Category category = categoryRepository.findById(id).orElse(null);
        if (category == null)
            return universalResponse("Category Not Found", null, HttpStatus.NOT_FOUND);
        return universalResponse("Category Found", category, HttpStatus.OK);
    }

    public ResponseEntity<MyResponseWrapper> addCategory(Category category) {
        try {
            Category saved = categoryRepository.save(category);
            return universalResponse("Category Added Successfully", saved, HttpStatus.CREATED);
        } catch (Exception e) {
            return universalResponse("Server Error: " + e.getMessage(), null, HttpStatus.INTERNAL_SERVER_ERROR);
        }
    }

    public ResponseEntity<MyResponseWrapper> updateCategory(Long id, Category category) {
        Category existing = categoryRepository.findById(id).orElse(null);
        if (existing == null) return universalResponse("Category Not Found", null, HttpStatus.NOT_FOUND);

        existing.setCategoryName(category.getCategoryName());
        Category updated = categoryRepository.save(existing);
        return universalResponse("Category Updated Successfully", updated, HttpStatus.OK);
    }

    public ResponseEntity<MyResponseWrapper> deleteCategory(Long id) {
        Category existing = categoryRepository.findById(id).orElse(null);
        if (existing == null) return universalResponse("Category Not Found", null, HttpStatus.NOT_FOUND);

        categoryRepository.delete(existing);
        return universalResponse("Category Deleted Successfully", null, HttpStatus.OK);
    }
}
