package com.scrumtracker.dto;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;

public class UserStoryRequest {
    @NotBlank(message = "Title is required")
    private String title;
    private String description;
    private String status;
    @NotNull(message = "Backlog id is required")
    private Long backlogId;
    @NotNull(message = "Developer id is required")
    private Long developerId;

    public UserStoryRequest() {}
    public String getTitle() { return title; }
    public void setTitle(String title) { this.title = title; }
    public String getDescription() { return description; }
    public void setDescription(String description) { this.description = description; }
    public String getStatus() { return status; }
    public void setStatus(String status) { this.status = status; }
    public Long getBacklogId() { return backlogId; }
    public void setBacklogId(Long backlogId) { this.backlogId = backlogId; }
    public Long getDeveloperId() { return developerId; }
    public void setDeveloperId(Long developerId) { this.developerId = developerId; }
}
