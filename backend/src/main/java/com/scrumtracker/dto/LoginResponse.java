package com.scrumtracker.dto;

public class LoginResponse {
    private String token;
    private String email;
    private String role;
    private boolean firstLogin;
    private String message;

    public LoginResponse() {}

    public LoginResponse(String token, String email, String role, boolean firstLogin, String message) {
        this.token = token;
        this.email = email;
        this.role = role;
        this.firstLogin = firstLogin;
        this.message = message;
    }

    public String getToken() { return token; }
    public void setToken(String token) { this.token = token; }
    public String getEmail() { return email; }
    public void setEmail(String email) { this.email = email; }
    public String getRole() { return role; }
    public void setRole(String role) { this.role = role; }
    public boolean isFirstLogin() { return firstLogin; }
    public void setFirstLogin(boolean firstLogin) { this.firstLogin = firstLogin; }
    public String getMessage() { return message; }
    public void setMessage(String message) { this.message = message; }
}
