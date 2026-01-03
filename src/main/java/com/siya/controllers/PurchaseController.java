package com.siya.controllers;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.web.bind.annotation.*;

import com.siya.dto.CodPurchaseRequest;
import com.siya.models.Purchase;
import com.siya.models.User;
import com.siya.models.Vehicle;
import com.siya.repositories.VehicleRepository;
import com.siya.responsewrapper.MyResponseWrapper;
import com.siya.services.PurchaseService;
import com.siya.services.UserService;

import jakarta.validation.Valid;

@RestController
@RequestMapping("/api/v1/purchases")
@CrossOrigin(origins = "http://localhost:3000")
public class PurchaseController {

    @Autowired
    private PurchaseService purchaseService;

    @Autowired
    private UserService userService;

    @Autowired
    private VehicleRepository vehicleRepository;

    @PostMapping("/cod")
    public ResponseEntity<MyResponseWrapper> placeCodPurchase(
            @Valid @RequestBody CodPurchaseRequest request,
            @AuthenticationPrincipal UserDetails userDetails
    ) {

        if (userDetails == null) {
            return new ResponseEntity<>(
                    new MyResponseWrapper("error", "Unauthorized", null),
                    HttpStatus.UNAUTHORIZED
            );
        }

        User user = userService.findByEmail(userDetails.getUsername());

        Vehicle vehicle = vehicleRepository.findById(request.getVehicleId())
                .orElseThrow(() -> new RuntimeException("Vehicle not found"));

        Purchase purchase = new Purchase();
        purchase.setVehicle(vehicle);
        purchase.setBuyer(user);
        purchase.setBuyerName(request.getBuyerName());
        purchase.setBuyerEmail(request.getBuyerEmail());
        purchase.setPaymentMethod("Cash on Delivery");
        purchase.setPaymentStatus("PENDING");

        return purchaseService.placePurchase(purchase);
    }
}
