package com.siya.Specification;

import com.siya.models.Vehicle;
import org.springframework.data.jpa.domain.Specification;

public class VehicleSpecification {

    public static Specification<Vehicle> hasCategory(String categoryName) {
        return (root, query, cb) -> {
            if (categoryName == null || categoryName.trim().isEmpty()) {
                return cb.conjunction(); // ✅ VERY IMPORTANT
            }
            return cb.equal(
                    cb.lower(root.get("category").get("categoryName")),
                    categoryName.toLowerCase()
            );
        };
    }

    public static Specification<Vehicle> hasBrand(String brandName) {
        return (root, query, cb) -> {
            if (brandName == null || brandName.trim().isEmpty()) {
                return cb.conjunction(); // ✅
            }
            return cb.equal(
                    cb.lower(root.get("vehicleBrand").get("name")),
                    brandName.toLowerCase()
            );
        };
    }

    public static Specification<Vehicle> hasType(String typeName) {
        return (root, query, cb) -> {
            if (typeName == null || typeName.trim().isEmpty()) {
                return cb.conjunction(); // ✅
            }
            return cb.equal(
                    cb.lower(root.get("vehicleType").get("typeName")),
                    typeName.toLowerCase()
            );
        };
    }
}
