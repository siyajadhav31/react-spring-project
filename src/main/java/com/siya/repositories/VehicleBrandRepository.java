package com.siya.repositories;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;
import com.siya.models.VehicleBrand;

@Repository
public interface VehicleBrandRepository extends JpaRepository<VehicleBrand, Long> {
}
