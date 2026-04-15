package com.scrumtracker.controller;
 
import com.scrumtracker.dto.DailyStandupRequest;
import com.scrumtracker.dto.DashboardResponse;
import com.scrumtracker.dto.UpdateStoryStatusRequest;
import com.scrumtracker.entity.DailyStandup;
import com.scrumtracker.entity.Team;
import com.scrumtracker.entity.UserStory;
import com.scrumtracker.service.DeveloperService;
import com.scrumtracker.service.TeamService;
import jakarta.validation.Valid;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;
 
import java.util.List;
 
@RestController
@RequestMapping("/developer")
public class DeveloperController {
 
    private final DeveloperService developerService;
    private final TeamService teamService;
 
    public DeveloperController(DeveloperService developerService, TeamService teamService) {
        this.developerService = developerService;
        this.teamService = teamService;
    }
 
    @GetMapping("/dashboard")
    public ResponseEntity<DashboardResponse> dashboard() {
        return ResponseEntity.ok(developerService.getDashboard());
    }
 
    @GetMapping("/stories")
    public ResponseEntity<List<UserStory>> getAssignedStories(Authentication authentication) {
        return ResponseEntity.ok(developerService.getAssignedStories(authentication.getName()));
    }
 
    @PutMapping("/stories/{storyId}/status")
    public ResponseEntity<UserStory> updateStoryStatus(@PathVariable Long storyId,@Valid @RequestBody UpdateStoryStatusRequest request,Authentication authentication) {
        return ResponseEntity.ok(developerService.updateStoryStatus(authentication.getName(), storyId, request)
        );
    }
 
    @PostMapping("/standups")
    public ResponseEntity<DailyStandup> addStandup(@Valid @RequestBody DailyStandupRequest request,
                                                   Authentication authentication) {
        return ResponseEntity.ok(developerService.addStandup(authentication.getName(), request));
    }
 
    @GetMapping("/standups")
    public ResponseEntity<List<DailyStandup>> getMyStandups(Authentication authentication) {
        return ResponseEntity.ok(developerService.getMyStandups(authentication.getName()));
    }
 
    @GetMapping("/teams")
    public ResponseEntity<List<Team>> getDeveloperTeams() {
        return ResponseEntity.ok(teamService.getTeamsForLoggedInDeveloper());
    }
}