package com.scrumtracker.controller;
 
import com.scrumtracker.dto.*;
import com.scrumtracker.entity.DailyStandup;
import com.scrumtracker.entity.SprintBacklog;
import com.scrumtracker.entity.Team;
import com.scrumtracker.entity.TeamMember;
import com.scrumtracker.entity.User;
import com.scrumtracker.entity.UserStory;
import com.scrumtracker.service.DashboardService;
import com.scrumtracker.service.ScrumMasterService;
import jakarta.validation.Valid;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
 
import java.util.List;
 
@RestController
@RequestMapping("/scrum")
public class ScrumMasterController {
 
    private final ScrumMasterService scrumMasterService;
    private final DashboardService dashboardService;
 
    public ScrumMasterController(ScrumMasterService scrumMasterService,
                                 DashboardService dashboardService) {
        this.scrumMasterService = scrumMasterService;
        this.dashboardService = dashboardService;
    }
 
    @GetMapping("/dashboard")
    public ResponseEntity<DashboardResponse> dashboard() {
        return ResponseEntity.ok(dashboardService.scrumDashboard());
    }
 
    @PostMapping("/team-members")
    public ResponseEntity<TeamMember> addDeveloperToTeam(@Valid @RequestBody TeamMemberRequest request) {
        return ResponseEntity.ok(scrumMasterService.addDeveloperToTeam(request));
    }
 
    @GetMapping("/teams/{teamId}/members")
    public ResponseEntity<List<TeamMember>> getTeamMembers(@PathVariable Long teamId) {
        return ResponseEntity.ok(scrumMasterService.getTeamMembers(teamId));
    }
 
    @DeleteMapping("/teams/{teamId}/members/{developerId}")
    public ResponseEntity<String> removeTeamMember(@PathVariable Long teamId,
                                                   @PathVariable Long developerId) {
        scrumMasterService.removeTeamMember(teamId, developerId);
        return ResponseEntity.ok("Developer removed from team successfully");
    }
 
    @GetMapping("/backlogs")
    public ResponseEntity<List<SprintBacklog>> getAllBacklogs() {
        return ResponseEntity.ok(scrumMasterService.getAllBacklogs());
    }
 
    @PostMapping("/backlogs")
    public ResponseEntity<SprintBacklog> createBacklog(@Valid @RequestBody SprintBacklogRequest request) {
        return ResponseEntity.ok(scrumMasterService.createBacklog(request));
    }
    
    @GetMapping("/stories")
    public ResponseEntity<List<UserStory>> getAllStories() {
        return ResponseEntity.ok(scrumMasterService.getAllStories());
    }
 
    @PostMapping("/stories")
    public ResponseEntity<UserStory> assignStory(@Valid @RequestBody UserStoryRequest request) {
        return ResponseEntity.ok(scrumMasterService.assignUserStory(request));
    }
 
    @GetMapping("/teams")
    public ResponseEntity<List<Team>> getTeams() {
        return ResponseEntity.ok(scrumMasterService.getTeams());
    }
 
    @GetMapping("/developers")
    public ResponseEntity<List<User>> getDevelopers() {
        return ResponseEntity.ok(scrumMasterService.getDevelopers());
    }
 
    @GetMapping("/scrum-masters")
    public ResponseEntity<List<User>> getScrumMasters() {
        return ResponseEntity.ok(scrumMasterService.getScrumMasters());
    }
 
    @PostMapping("/teams")
    public ResponseEntity<Team> createTeam(@Valid @RequestBody TeamRequest request) {
        return ResponseEntity.ok(scrumMasterService.createTeam(request));
    }
 
    @GetMapping("/teams/all")
    public ResponseEntity<List<Team>> getAllTeams() {
        return ResponseEntity.ok(scrumMasterService.getAllTeams());
    }
 
    @GetMapping("/teams/{teamId}/standups")
    public ResponseEntity<List<DailyStandup>> getTeamStandups(@PathVariable Long teamId) {
        return ResponseEntity.ok(scrumMasterService.getTeamStandups(teamId));
    }
    
    @PutMapping("/standups/{standupId}/solution")
    public ResponseEntity<String> addBlockerSolution(@PathVariable Long standupId,
                                                     @Valid @RequestBody BlockerSolutionRequest request) {
        scrumMasterService.addBlockerSolution(standupId, request.getBlockerSolution());
        return ResponseEntity.ok("Blocker solution saved successfully");
    }
}