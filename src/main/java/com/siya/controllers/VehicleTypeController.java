package com.siya.controllers;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import com.siya.models.VehicleType;
import com.siya.responsewrapper.MyResponseWrapper;
import com.siya.services.VehicleTypeService;

@RestController
@RequestMapping("/api/v1/types")
@CrossOrigin(origins = "http://localhost:3000")
public class VehicleTypeController {

    @Autowired
    private VehicleTypeService typeService;

    @GetMapping("/get/all")
    public ResponseEntity<MyResponseWrapper> getAllTypes() {
        return (ResponseEntity<MyResponseWrapper>) typeService.getAllTypes();
    }

    @GetMapping("/get/{id}")
    public ResponseEntity<MyResponseWrapper> getTypeById(@PathVariable Long id) {
        return (ResponseEntity<MyResponseWrapper>) typeService.getTypeById(id);
    }

    @PostMapping("/admin/add")
    public ResponseEntity<MyResponseWrapper> addType(@RequestBody VehicleType type) {
        return (ResponseEntity<MyResponseWrapper>) typeService.addType(type);
    }

    @PutMapping("/admin/update/{id}")
    public ResponseEntity<MyResponseWrapper> updateType(@PathVariable Long id, @RequestBody VehicleType type) {
        return (ResponseEntity<MyResponseWrapper>) typeService.updateType(id, type);
    }

    @DeleteMapping("/admin/delete/{id}")
    public ResponseEntity<MyResponseWrapper> deleteType(@PathVariable Long id) {
        return (ResponseEntity<MyResponseWrapper>) typeService.deleteType(id);
    }
}
