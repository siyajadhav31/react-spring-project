package com.siya.dto;

import jakarta.validation.constraints.Email;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import lombok.Data;

@Data
public class CodPurchaseRequest {

    @NotNull
    private Long vehicleId;

    @NotBlank
    private String buyerName;

    @NotBlank
    @Email
    private String buyerEmail;
}
