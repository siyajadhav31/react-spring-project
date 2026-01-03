package com.siya;

import org.springframework.boot.CommandLineRunner;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Component;
import org.springframework.beans.factory.annotation.Autowired;

import com.siya.models.User;
import com.siya.repositories.UserRepository;
import com.siya.enums.Role;

@Component
public class AdminPasswordReset implements CommandLineRunner {

    @Autowired
    private UserRepository userRepository;

    @Autowired
    private PasswordEncoder passwordEncoder;

    @Override
    public void run(String... args) throws Exception {
        // ---------------- Admin reset ----------------
        String adminEmail = "admin@gmail.com";
        String adminNewPassword = "admin123";

        User admin = userRepository.findByEmailIgnoreCase(adminEmail)
                .orElseThrow(() -> new RuntimeException("Admin user not found!"));

        if (admin.getRole() != Role.ADMIN) {
            throw new RuntimeException("This user is not an admin!");
        }

        admin.setPassword(passwordEncoder.encode(adminNewPassword));
        userRepository.save(admin);

        System.out.println("✅ Admin password updated to: " + adminNewPassword);

        // ---------------- User reset ----------------
        String userEmail = "test@gmail.com";
        String userNewPassword = "user123";

        User user = userRepository.findByEmailIgnoreCase(userEmail)
                .orElseThrow(() -> new RuntimeException("User not found!"));

        if (user.getRole() != Role.USER) {
            throw new RuntimeException("This user is not a regular USER!");
        }

        user.setPassword(passwordEncoder.encode(userNewPassword));
        userRepository.save(user);

        System.out.println("✅ User password updated for " + userEmail + " to: " + userNewPassword);
    }
}
