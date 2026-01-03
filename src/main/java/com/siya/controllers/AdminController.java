package com.siya.controllers;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import com.siya.daos.UserLogin;
import com.siya.responsewrapper.MyResponseWrapper;
import com.siya.services.UserService;

@RestController
@RequestMapping("/api/v2/admin")
@CrossOrigin("http://localhost:3000")
public class AdminController {

    @Autowired
    private UserService userService;

    @PostMapping("/login")
    public ResponseEntity<MyResponseWrapper> login(
            @RequestBody UserLogin req) {
        return userService.adminLogin(req);
    }
}
