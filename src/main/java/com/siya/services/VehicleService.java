package com.siya.services;

import java.io.File;
import java.io.IOException;
import java.util.List;
import java.util.stream.Collectors;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.stereotype.Service;
import org.springframework.util.StringUtils;
import org.springframework.web.multipart.MultipartFile;
import org.springframework.data.domain.Sort;

import com.siya.Specification.VehicleSpecification;
import com.siya.dto.VehicleDTO;
import com.siya.models.Vehicle;
import com.siya.repositories.VehicleRepository;
import com.siya.responsewrapper.MyResponseWrapper;

@Service
public class VehicleService {

    @Autowired
    private VehicleRepository vehicleRepository;

    private ResponseEntity<MyResponseWrapper> universalResponse(String message, Object data, HttpStatus status) {
        return new ResponseEntity<>(
            new MyResponseWrapper(status.is2xxSuccessful() ? "success" : "error", message, data),
            status
        );
    }

    // ------------------ GET ALL VEHICLES ------------------
    public ResponseEntity<MyResponseWrapper> getAllVehicles() {
        try {
            List<VehicleDTO> list = vehicleRepository.findAll()
                    .stream()
                    .map(this::mapToDTO)
                    .collect(Collectors.toList());
            return universalResponse("All Vehicles Fetched", list, HttpStatus.OK);
        } catch (Exception e) {
            return universalResponse("Failed to fetch vehicles: " + e.getMessage(), null, HttpStatus.INTERNAL_SERVER_ERROR);
        }
    }

    // ------------------ GET VEHICLE BY ID ------------------
    public ResponseEntity<MyResponseWrapper> getVehicleById(Long id) {
        try {
            return vehicleRepository.findById(id)
                    .map(vehicle -> universalResponse("Vehicle Found", mapToDTO(vehicle), HttpStatus.OK))
                    .orElseGet(() -> universalResponse("Vehicle Not Found", null, HttpStatus.NOT_FOUND));
        } catch (Exception e) {
            return universalResponse("Failed to fetch vehicle: " + e.getMessage(), null, HttpStatus.INTERNAL_SERVER_ERROR);
        }
    }

    // ------------------ ADD VEHICLE ------------------
    public ResponseEntity<MyResponseWrapper> addVehicle(Vehicle vehicle, MultipartFile file) {
        try {
            handleFileUpload(vehicle, file);
            Vehicle saved = vehicleRepository.save(vehicle);
            return universalResponse("Vehicle Added Successfully", mapToDTO(saved), HttpStatus.CREATED);
        } catch (Exception e) {
            return universalResponse("Add Vehicle Failed: " + e.getMessage(), null, HttpStatus.INTERNAL_SERVER_ERROR);
        }
    }

    // ------------------ UPDATE VEHICLE ------------------
    public ResponseEntity<MyResponseWrapper> updateVehicle(Long id, Vehicle vehicle, MultipartFile file) {
        try {
            return vehicleRepository.findById(id).map(old -> {
                old.setModelName(vehicle.getModelName());
                old.setPrice(vehicle.getPrice());
                old.setCategory(vehicle.getCategory());
                old.setVehicleBrand(vehicle.getVehicleBrand());
                old.setVehicleType(vehicle.getVehicleType());

                try {
                    handleFileUpload(old, file);
                    Vehicle updated = vehicleRepository.save(old);
                    return universalResponse("Vehicle Updated Successfully", mapToDTO(updated), HttpStatus.OK);
                } catch (Exception e) {
                    return universalResponse("Update Failed: " + e.getMessage(), null, HttpStatus.INTERNAL_SERVER_ERROR);
                }
            }).orElseGet(() -> universalResponse("Vehicle Not Found", null, HttpStatus.NOT_FOUND));
        } catch (Exception e) {
            return universalResponse("Update Failed: " + e.getMessage(), null, HttpStatus.INTERNAL_SERVER_ERROR);
        }
    }

    // ------------------ FILTER VEHICLES ------------------
    public ResponseEntity<MyResponseWrapper> filterVehicles(
            String category,
            String brand,
            String type,
            String sort
    ) {
        try {
            Sort sortOrder = "desc".equalsIgnoreCase(sort) ? Sort.by("price").descending() : Sort.by("price").ascending();

            List<VehicleDTO> list = vehicleRepository
                    .findAll(
                            VehicleSpecification.hasCategory(category)
                                    .and(VehicleSpecification.hasBrand(brand))
                                    .and(VehicleSpecification.hasType(type)),
                            sortOrder
                    )
                    .stream()
                    .map(this::mapToDTO)
                    .collect(Collectors.toList());

            return universalResponse("Filtered vehicles", list, HttpStatus.OK);
        } catch (Exception e) {
            return universalResponse("Filter failed: " + e.getMessage(), null, HttpStatus.INTERNAL_SERVER_ERROR);
        }
    }

    // ------------------ DELETE VEHICLE ------------------
    public ResponseEntity<MyResponseWrapper> deleteVehicle(Long id) {
        try {
            if (!vehicleRepository.existsById(id))
                return universalResponse("Vehicle Not Found", null, HttpStatus.NOT_FOUND);

            vehicleRepository.deleteById(id);
            return universalResponse("Vehicle Deleted Successfully", null, HttpStatus.OK);
        } catch (Exception e) {
            return universalResponse("Delete Failed: " + e.getMessage(), null, HttpStatus.INTERNAL_SERVER_ERROR);
        }
    }

    // ------------------ FILE UPLOAD ------------------
    private void handleFileUpload(Vehicle vehicle, MultipartFile file) throws IOException {
        if (file != null && !file.isEmpty()) {
            String fileName = System.currentTimeMillis() + "-" + StringUtils.cleanPath(file.getOriginalFilename());
            String uploadDir = System.getProperty("user.dir") + "/uploads/vehicles/";
            File folder = new File(uploadDir);
            if (!folder.exists()) folder.mkdirs();
            file.transferTo(new File(uploadDir + fileName));
            vehicle.setImageUrl("uploads/vehicles/" + fileName);
        }
    }

    // ------------------ MAP ENTITY → DTO ------------------
    private VehicleDTO mapToDTO(Vehicle v) {
        VehicleDTO dto = new VehicleDTO();
        dto.setId(v.getId());
        dto.setModelName(v.getModelName());
        dto.setPrice(v.getPrice());

        dto.setCategoryName(v.getCategory() != null ? v.getCategory().getCategoryName() : null);
        dto.setBrandName(v.getVehicleBrand() != null ? v.getVehicleBrand().getName() : null);
        dto.setTypeName(v.getVehicleType() != null ? v.getVehicleType().getTypeName() : null);

        String imagePath = v.getImageUrl() != null
                ? "http://localhost:8080/" + v.getImageUrl()
                : "http://localhost:8080/images/placeholder.png";
        dto.setImageUrl(imagePath);

        return dto;
    }
}
