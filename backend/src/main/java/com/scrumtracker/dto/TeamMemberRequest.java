package com.scrumtracker.dto;

import jakarta.validation.constraints.NotNull;

public class TeamMemberRequest {
    @NotNull(message = "Team id is required")
    private Long teamId;

    @NotNull(message = "Developer id is required")
    private Long developerId;

    public TeamMemberRequest() {}
    public Long getTeamId() { return teamId; }
    public void setTeamId(Long teamId) { this.teamId = teamId; }
    public Long getDeveloperId() { return developerId; }
    public void setDeveloperId(Long developerId) { this.developerId = developerId; }
}
