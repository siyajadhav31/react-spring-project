package com.siya.services;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.stereotype.Service;

import com.siya.models.Purchase;
import com.siya.repositories.PurchaseRepository;
import com.siya.responsewrapper.MyResponseWrapper;

@Service
public class PurchaseService {

    @Autowired
    private PurchaseRepository purchaseRepository;

    public ResponseEntity<MyResponseWrapper> placePurchase(Purchase purchase) {
        Purchase saved = purchaseRepository.save(purchase);

        return new ResponseEntity<>(
                new MyResponseWrapper(
                        "success",
                        "Order placed successfully with Cash on Delivery",
                        saved
                ),
                HttpStatus.CREATED
        );
    }
}
