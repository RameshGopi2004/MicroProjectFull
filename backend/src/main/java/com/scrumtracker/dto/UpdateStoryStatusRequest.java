package com.scrumtracker.dto;
 
import jakarta.validation.constraints.NotBlank;
 
public class UpdateStoryStatusRequest {
 
    @NotBlank(message = "Status is required")
    private String status;
 
    public UpdateStoryStatusRequest() {
    }
 
    public UpdateStoryStatusRequest(String status) {
        this.status = status;
    }
 
    public String getStatus() {
        return status;
    }
 
    public void setStatus(String status) {
        this.status = status;
    }
}