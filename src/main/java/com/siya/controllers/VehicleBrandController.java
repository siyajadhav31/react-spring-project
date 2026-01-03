package com.siya.controllers;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import com.siya.models.VehicleBrand;
import com.siya.responsewrapper.MyResponseWrapper;
import com.siya.services.VehicleBrandService;

import org.springframework.http.ResponseEntity;

@RestController
@RequestMapping("/api/v1/brands")
@CrossOrigin(origins = "http://localhost:3000")
public class VehicleBrandController {

    @Autowired
    private VehicleBrandService vehicleBrandService;

    @PostMapping("/add")
    public ResponseEntity<MyResponseWrapper> addBrand(@RequestBody VehicleBrand brand) {
        return (ResponseEntity<MyResponseWrapper>) vehicleBrandService.addBrand(brand);
    }

    @GetMapping("/get/all")
    public ResponseEntity<MyResponseWrapper> getAllBrands() {
        return (ResponseEntity<MyResponseWrapper>) vehicleBrandService.getAllBrands();
    }

    @GetMapping("/get/{id}")
    public ResponseEntity<MyResponseWrapper> getBrandById(@PathVariable Long id) {
        return (ResponseEntity<MyResponseWrapper>) vehicleBrandService.getBrandById(id);
    }

    @PutMapping("/update/{id}")
    public ResponseEntity<MyResponseWrapper> updateBrand(@PathVariable Long id, @RequestBody VehicleBrand brand) {
        return (ResponseEntity<MyResponseWrapper>) vehicleBrandService.updateBrand(id, brand);
    }

    @DeleteMapping("/delete/{id}")
    public ResponseEntity<MyResponseWrapper> deleteBrand(@PathVariable Long id) {
        return (ResponseEntity<MyResponseWrapper>) vehicleBrandService.deleteBrand(id);
    }
}
