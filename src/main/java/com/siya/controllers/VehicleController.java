package com.siya.controllers;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.multipart.MultipartFile;

import com.siya.models.Vehicle;
import com.siya.responsewrapper.MyResponseWrapper;
import com.siya.services.VehicleService;

import org.springframework.http.ResponseEntity;
import org.springframework.http.HttpStatus;

@RestController
@RequestMapping("/api/v1/vehicles")
@CrossOrigin(origins = "http://localhost:3000")
public class VehicleController {

    @Autowired
    private VehicleService vehicleService;

    // GET all vehicles
    @GetMapping("/get/all")
    public ResponseEntity<MyResponseWrapper> getAllVehicles() {
        return vehicleService.getAllVehicles();
    }

    // ADD vehicle (with file upload)
    @PostMapping("/add")
    public ResponseEntity<MyResponseWrapper> addVehicle(
            @ModelAttribute Vehicle vehicle,
            @RequestParam(required = false) MultipartFile file
    ) {
        try {
            return vehicleService.addVehicle(vehicle, file);
        } catch (Exception e) {
            e.printStackTrace();
            return new ResponseEntity<>(
                new MyResponseWrapper("error", "Failed to add vehicle: " + e.getMessage(), null),
                HttpStatus.INTERNAL_SERVER_ERROR
            );
        }
    }

    // UPDATE vehicle
    @PutMapping("/update/{id}")
    public ResponseEntity<MyResponseWrapper> updateVehicle(
            @PathVariable Long id,
            @ModelAttribute Vehicle vehicle,
            @RequestParam(required = false) MultipartFile file
    ) {
        return vehicleService.updateVehicle(id, vehicle, file);
    }

    // FILTER vehicles with category, brand, type, sort
    @GetMapping("/filter")
    public ResponseEntity<MyResponseWrapper> filterVehicles(
            @RequestParam(required = false) String category,
            @RequestParam(required = false) String brand,
            @RequestParam(required = false) String type,
            @RequestParam(required = false, defaultValue = "asc") String sort
    ) {
        return vehicleService.filterVehicles(category, brand, type, sort);
    }

    // DELETE vehicle
    @DeleteMapping("/delete/{id}")
    public ResponseEntity<MyResponseWrapper> deleteVehicle(@PathVariable Long id) {
        return vehicleService.deleteVehicle(id);
    }
}
