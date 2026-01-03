package com.siya.services;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.stereotype.Service;

import com.siya.models.VehicleType;
import com.siya.repositories.VehicleTypeRepository;
import com.siya.responsewrapper.MyResponseWrapper;

@Service
public class VehicleTypeService {

    @Autowired
    private VehicleTypeRepository vehicleTypeRepository;

    private ResponseEntity<MyResponseWrapper> universalResponse(String message, Object data, HttpStatus status) {
        return new ResponseEntity<>(new MyResponseWrapper(
                status.is2xxSuccessful() ? "success" : "error",
                message,
                data
        ), status);
    }


    public ResponseEntity<?> addType(VehicleType type) {
        if (type.getTypeName() == null || type.getTypeName().isEmpty())
            return universalResponse("Type name cannot be empty", null, HttpStatus.BAD_REQUEST);

        VehicleType saved = vehicleTypeRepository.save(type);
        return universalResponse("Vehicle type added successfully", saved, HttpStatus.CREATED);
    }

    public ResponseEntity<?> getAllTypes() {
        List<VehicleType> list = vehicleTypeRepository.findAll();
        return universalResponse("All vehicle types fetched", list, HttpStatus.OK);
    }

    public ResponseEntity<?> getTypeById(Long id) {
        VehicleType type = vehicleTypeRepository.findById(id).orElse(null);
        if (type == null) return universalResponse("Vehicle type not found", null, HttpStatus.NOT_FOUND);
        return universalResponse("Vehicle type found", type, HttpStatus.OK);
    }

    public ResponseEntity<?> updateType(Long id, VehicleType newType) {
        VehicleType existing = vehicleTypeRepository.findById(id).orElse(null);
        if (existing == null) return universalResponse("Vehicle type not found", null, HttpStatus.NOT_FOUND);

        existing.setTypeName(newType.getTypeName());
        vehicleTypeRepository.save(existing);
        return universalResponse("Vehicle type updated successfully", existing, HttpStatus.OK);
    }

    public ResponseEntity<?> deleteType(Long id) {
        VehicleType existing = vehicleTypeRepository.findById(id).orElse(null);
        if (existing == null) return universalResponse("Vehicle type not found", null, HttpStatus.NOT_FOUND);

        vehicleTypeRepository.delete(existing);
        return universalResponse("Vehicle type deleted successfully", null, HttpStatus.OK);
    }
}
