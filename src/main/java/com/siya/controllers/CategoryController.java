package com.siya.controllers;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import com.siya.models.Category;
import com.siya.responsewrapper.MyResponseWrapper;
import com.siya.services.CategoryService;

import org.springframework.http.ResponseEntity;

@RestController
@RequestMapping("/api/v1/categories")
@CrossOrigin(origins = "http://localhost:3000")
public class CategoryController {

    @Autowired
    private CategoryService categoryService;

    @GetMapping("/get/all")
    public ResponseEntity<MyResponseWrapper> getAllCategories() {
        return categoryService.getAllCategories();
    }

    @GetMapping("/get/{id}")
    public ResponseEntity<MyResponseWrapper> getCategoryById(@PathVariable Long id) {
        return categoryService.getCategoryById(id);
    }

    @PostMapping("/add")
    public ResponseEntity<MyResponseWrapper> addCategory(@RequestBody Category category) {
        return categoryService.addCategory(category);
    }

    @PutMapping("/update/{id}")
    public ResponseEntity<MyResponseWrapper> updateCategory(@PathVariable Long id, @RequestBody Category category) {
        return categoryService.updateCategory(id, category);
    }

    @DeleteMapping("/delete/{id}")
    public ResponseEntity<MyResponseWrapper> deleteCategory(@PathVariable Long id) {
        return categoryService.deleteCategory(id);
    }
}
