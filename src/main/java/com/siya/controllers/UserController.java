package com.siya.controllers;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import com.siya.daos.UserLogin;
import com.siya.models.User;
import com.siya.responsewrapper.MyResponseWrapper;
import com.siya.services.UserService;

@RestController
@RequestMapping("/api/v2/user")
@CrossOrigin("http://localhost:3000") // ✅ VERY IMPORTANT
public class UserController {

    @Autowired
    private UserService userService;

    // ---------------- USER LOGIN ----------------
    @PostMapping("/login")
    public ResponseEntity<MyResponseWrapper> login(@RequestBody UserLogin req) {
        return userService.userLogin(req);
    }

    // ---------------- USER REGISTER ----------------
    @PostMapping("/register")
    public ResponseEntity<MyResponseWrapper> register(@RequestBody User user) {
        return userService.registerUser(user);
    }
}
