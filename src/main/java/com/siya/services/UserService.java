package com.siya.services;

import java.util.Collections;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.security.authentication.AuthenticationManager;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.core.Authentication;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;

import com.siya.daos.UserLogin;
import com.siya.enums.Role;
import com.siya.jwt.JWTTokenGenerator;
import com.siya.models.User;
import com.siya.repositories.UserRepository;
import com.siya.responsewrapper.MyResponseWrapper;

@Service
public class UserService {

    @Autowired
    private UserRepository userRepository;

    @Autowired
    private PasswordEncoder passwordEncoder;

    @Autowired
    private AuthenticationManager authenticationManager;

    @Autowired
    private JWTTokenGenerator jwtTokenGenerator;

    // ================= ADMIN LOGIN =================
    public ResponseEntity<MyResponseWrapper> adminLogin(UserLogin req) {

        User user = userRepository.findByEmailIgnoreCase(req.getEmail())
                .orElse(null);

        if (user == null) {
            return ResponseEntity.status(401)
                    .body(new MyResponseWrapper("error", "Invalid credentials", null));
        }

        if (user.getRole() != Role.ADMIN) {
            return ResponseEntity.status(403)
                    .body(new MyResponseWrapper("error", "Access denied", null));
        }

        // ✅ SPRING AUTHENTICATION (THIS WAS MISSING)
        Authentication authentication = authenticationManager.authenticate(
                new UsernamePasswordAuthenticationToken(
                        req.getEmail(),
                        req.getPassword()
                )
        );

        // ✅ JWT FROM AUTHENTICATION
        String token = jwtTokenGenerator.generateToken(authentication);

        return ResponseEntity.ok(
                new MyResponseWrapper(
                        "success",
                        "Admin login successful",
                        Collections.singletonMap("token", token)
                )
        );
    }

    // ================= USER LOGIN =================
    public ResponseEntity<MyResponseWrapper> userLogin(UserLogin req) {

        User user = userRepository.findByEmailIgnoreCase(req.getEmail())
                .orElse(null);

        if (user == null) {
            return ResponseEntity.status(401)
                    .body(new MyResponseWrapper("error", "Invalid credentials", null));
        }

        if (user.getRole() != Role.USER) {
            return ResponseEntity.status(403)
                    .body(new MyResponseWrapper("error", "Access denied", null));
        }

        Authentication authentication = authenticationManager.authenticate(
                new UsernamePasswordAuthenticationToken(
                        req.getEmail(),
                        req.getPassword()
                )
        );

        String token = jwtTokenGenerator.generateToken(authentication);

        return ResponseEntity.ok(
                new MyResponseWrapper(
                        "success",
                        "User login successful",
                        Collections.singletonMap("token", token)
                )
        );
    }

    // ================= USER REGISTER =================
    public ResponseEntity<MyResponseWrapper> registerUser(User user) {

        if (userRepository.findByEmailIgnoreCase(user.getEmail()).isPresent()) {
            return ResponseEntity.badRequest()
                    .body(new MyResponseWrapper("error", "Email already exists", null));
        }

        user.setPassword(passwordEncoder.encode(user.getPassword()));
        user.setRole(Role.USER);

        userRepository.save(user);

        return ResponseEntity.ok(
                new MyResponseWrapper("success", "User registered successfully", null)
        );
    }

	public User findByEmail(String username) {
		// TODO Auto-generated method stub
		return null;
	}
}
