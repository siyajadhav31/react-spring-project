package com.siya.repositories;

import java.util.List;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.JpaSpecificationExecutor;
import org.springframework.stereotype.Repository;
import com.siya.models.Vehicle;

@Repository
public interface VehicleRepository extends JpaRepository<Vehicle, Long>, JpaSpecificationExecutor<Vehicle> {
    List<Vehicle> findByCategory_Id(Long categoryId);
    List<Vehicle> findByVehicleBrand_Id(Long brandId);
    List<Vehicle> findByVehicleType_Id(Long typeId);
    List<Vehicle> findByCategory_CategoryNameIgnoreCase(String categoryName);
}

