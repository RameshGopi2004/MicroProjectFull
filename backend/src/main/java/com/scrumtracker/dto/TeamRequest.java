package com.scrumtracker.dto;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;

public class TeamRequest {
    @NotBlank(message = "Team name is required")
    private String name;

    @NotNull(message = "Scrum master id is required")
    private Long scrumMasterId;

    public TeamRequest() {}
    public String getName() { return name; }
    public void setName(String name) { this.name = name; }
    public Long getScrumMasterId() { return scrumMasterId; }
    public void setScrumMasterId(Long scrumMasterId) { this.scrumMasterId = scrumMasterId; }
}
