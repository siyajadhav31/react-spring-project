package com.siya.repositories;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import com.siya.models.VehicleType;

@Repository

public interface VehicleTypeRepository extends JpaRepository<VehicleType, Long> {

}
