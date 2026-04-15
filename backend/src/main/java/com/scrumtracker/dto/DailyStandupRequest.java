package com.scrumtracker.dto;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;

public class DailyStandupRequest {
    @NotNull(message = "Team id is required")
    private Long teamId;

    @NotBlank(message = "Yesterday work is required")
    private String yesterdayWork;

    @NotBlank(message = "Today plan is required")
    private String todayPlan;

    private String blockers;

    public DailyStandupRequest() {}
    public Long getTeamId() { return teamId; }
    public void setTeamId(Long teamId) { this.teamId = teamId; }
    public String getYesterdayWork() { return yesterdayWork; }
    public void setYesterdayWork(String yesterdayWork) { this.yesterdayWork = yesterdayWork; }
    public String getTodayPlan() { return todayPlan; }
    public void setTodayPlan(String todayPlan) { this.todayPlan = todayPlan; }
    public String getBlockers() { return blockers; }
    public void setBlockers(String blockers) { this.blockers = blockers; }
}
