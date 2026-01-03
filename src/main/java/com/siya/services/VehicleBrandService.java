package com.siya.services;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.stereotype.Service;

import com.siya.models.VehicleBrand;
import com.siya.repositories.VehicleBrandRepository;
import com.siya.responsewrapper.MyResponseWrapper;

@Service
public class VehicleBrandService {

    @Autowired
    private VehicleBrandRepository vehicleBrandRepository;

    private ResponseEntity<MyResponseWrapper> universalResponse(String message, Object data, HttpStatus status) {
        return new ResponseEntity<>(new MyResponseWrapper(
                status.is2xxSuccessful() ? "success" : "error",
                message,
                data
        ), status);
    }


    // ADD BRAND
    public ResponseEntity<?> addBrand(VehicleBrand brand) {
        if (brand.getName() == null || brand.getName().isEmpty())
            return universalResponse("Brand name cannot be empty", null, HttpStatus.BAD_REQUEST);

        VehicleBrand saved = vehicleBrandRepository.save(brand);
        return universalResponse("Brand added successfully", saved, HttpStatus.CREATED);
    }

    // GET ALL BRANDS
    public ResponseEntity<?> getAllBrands() {
        List<VehicleBrand> list = vehicleBrandRepository.findAll();
        return universalResponse("All brands fetched", list, HttpStatus.OK);
    }

    // GET BRAND BY ID
    public ResponseEntity<?> getBrandById(Long id) {
        VehicleBrand brand = vehicleBrandRepository.findById(id).orElse(null);

        if (brand == null)
            return universalResponse("Brand not found", null, HttpStatus.NOT_FOUND);

        return universalResponse("Brand found", brand, HttpStatus.OK);
    }

    // UPDATE BRAND
    public ResponseEntity<?> updateBrand(Long id, VehicleBrand brand) {
        VehicleBrand existing = vehicleBrandRepository.findById(id).orElse(null);

        if (existing == null)
            return universalResponse("Brand not found", null, HttpStatus.NOT_FOUND);

        existing.setName(brand.getName());
        vehicleBrandRepository.save(existing);

        return universalResponse("Brand updated successfully", existing, HttpStatus.OK);
    }

    // DELETE BRAND
    public ResponseEntity<?> deleteBrand(Long id) {
        VehicleBrand existing = vehicleBrandRepository.findById(id).orElse(null);

        if (existing == null)
            return universalResponse("Brand not found", null, HttpStatus.NOT_FOUND);

        vehicleBrandRepository.delete(existing);

        return universalResponse("Brand deleted successfully", null, HttpStatus.OK);
    }
}
