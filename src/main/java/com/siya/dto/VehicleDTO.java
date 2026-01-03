package com.siya.dto;

import lombok.Data;

@Data
public class VehicleDTO {
    private Long id;
    private String modelName;
    private Double price;
    private String imageUrl;

    private String categoryName;
    private String brandName;
    private String typeName;
	public void setStockNumber(Integer stockNumber) {
		// TODO Auto-generated method stub
		
	}
}
