package com.siya.daos;

import lombok.Data;

@Data
public class UserRegister {
    private String fullName;
    private String email;
    private String password;
    private String address;
    private String pincode;
    private String role; // <-- THIS MUST BE STRING
}
