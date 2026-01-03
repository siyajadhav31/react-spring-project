package com.siya.responsewrapper;

public class MyResponseWrapper {
    private String status; // "success" or "error"
    private String message;
    private Object data;

    public MyResponseWrapper() {}

    public MyResponseWrapper(String status, String message, Object data) {
        this.status = status;
        this.message = message;
        this.data = data;
    }

    // Getters & Setters
    public String getStatus() { return status; }
    public void setStatus(String status) { this.status = status; }

    public String getMessage() { return message; }
    public void setMessage(String message) { this.message = message; }

    public Object getData() { return data; }
    public void setData(Object data) { this.data = data; }
}
