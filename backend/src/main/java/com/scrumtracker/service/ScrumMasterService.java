package com.scrumtracker.service;
 
import com.scrumtracker.dto.DailyStandupRequest;
import com.scrumtracker.dto.SprintBacklogRequest;
import com.scrumtracker.dto.TeamMemberRequest;
import com.scrumtracker.dto.TeamRequest;
import com.scrumtracker.dto.UserStoryRequest;
import com.scrumtracker.entity.*;
import com.scrumtracker.enums.Role;
import com.scrumtracker.exception.DuplicateResourceException;
import com.scrumtracker.exception.InvalidRequestException;
import com.scrumtracker.exception.ResourceNotFoundException;
import com.scrumtracker.repository.*;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
 
import java.time.LocalDate;
import java.util.List;
import java.util.Map;
 
@Service
public class ScrumMasterService {
 
    private final TeamRepository teamRepository;
    private final TeamMemberRepository teamMemberRepository;
    private final UserRepository userRepository;
    private final SprintBacklogRepository sprintBacklogRepository;
    private final UserStoryRepository userStoryRepository;
    private final DailyStandupRepository dailyStandupRepository;
 
    public ScrumMasterService(TeamRepository teamRepository,
                              TeamMemberRepository teamMemberRepository,
                              UserRepository userRepository,
                              SprintBacklogRepository sprintBacklogRepository,
                              UserStoryRepository userStoryRepository,
                              DailyStandupRepository dailyStandupRepository) {
        this.teamRepository = teamRepository;
        this.teamMemberRepository = teamMemberRepository;
        this.userRepository = userRepository;
        this.sprintBacklogRepository = sprintBacklogRepository;
        this.userStoryRepository = userStoryRepository;
        this.dailyStandupRepository = dailyStandupRepository;
    }
 
    public TeamMember addDeveloperToTeam(TeamMemberRequest request) {
        Team team = teamRepository.findById(request.getTeamId())
                .orElseThrow(() -> new ResourceNotFoundException("Team not found"));
 
        User developer = userRepository.findById(request.getDeveloperId())
                .orElseThrow(() -> new ResourceNotFoundException("Developer not found"));
 
        if (developer.getRole() != Role.DEVELOPER) {
            throw new InvalidRequestException("Selected user is not a developer");
        }
 
        if (teamMemberRepository
                .findByTeam_IdAndDeveloper_Id(request.getTeamId(), request.getDeveloperId())
                .isPresent()) {
            throw new DuplicateResourceException("Developer already added to team");
        }
 
        TeamMember tm = new TeamMember();
        tm.setTeam(team);
        tm.setDeveloper(developer);
 
        return teamMemberRepository.save(tm);
    }
 
    public List<TeamMember> getTeamMembers(Long teamId) {
        return teamMemberRepository.findByTeam_Id(teamId);
    }
 
    @Transactional
    public void removeTeamMember(Long teamId, Long developerId) {
        TeamMember member = teamMemberRepository
                .findByTeam_IdAndDeveloper_Id(teamId, developerId)
                .orElseThrow(() -> new ResourceNotFoundException("Team member not found"));
 
        teamMemberRepository.delete(member);
    }
 
    public SprintBacklog createBacklog(SprintBacklogRequest request) {
        Team team = teamRepository.findById(request.getTeamId())
                .orElseThrow(() -> new ResourceNotFoundException("Team not found"));
 
        SprintBacklog backlog = new SprintBacklog();
        backlog.setTitle(request.getTitle());
        backlog.setGoal(request.getGoal());
        backlog.setStartDate(request.getStartDate());
        backlog.setEndDate(request.getEndDate());
        backlog.setStatus(request.getStatus());
        backlog.setTeam(team);
 
        return sprintBacklogRepository.save(backlog);
    }
 
    public List<SprintBacklog> getAllBacklogs() {
        return sprintBacklogRepository.findAll();
    }
 
    public UserStory assignUserStory(UserStoryRequest request) {
        SprintBacklog backlog = sprintBacklogRepository.findById(request.getBacklogId())
                .orElseThrow(() -> new ResourceNotFoundException("Backlog not found"));
 
        User developer = userRepository.findById(request.getDeveloperId())
                .orElseThrow(() -> new ResourceNotFoundException("Developer not found"));
 
        if (developer.getRole() != Role.DEVELOPER) {
            throw new InvalidRequestException("Selected user is not a developer");
        }
 
        UserStory story = new UserStory();
        story.setTitle(request.getTitle());
        story.setDescription(request.getDescription());
        story.setStatus(request.getStatus());
        story.setSprintBacklog(backlog);
        story.setDeveloper(developer);
 
        return userStoryRepository.save(story);
    }
     
    public List<UserStory> getAllStories() {
        return userStoryRepository.findAll();
    }
 
    public List<DailyStandup> getTeamStandups(Long teamId) {
        return dailyStandupRepository.findByTeamId(teamId);
    }
 
    public DailyStandup recordStandupForDeveloper(Long developerId, DailyStandupRequest request) {
        Team team = teamRepository.findById(request.getTeamId())
                .orElseThrow(() -> new ResourceNotFoundException("Team not found"));
 
        User developer = userRepository.findById(developerId)
                .orElseThrow(() -> new ResourceNotFoundException("Developer not found"));
 
        DailyStandup dailyStandup = new DailyStandup();
        dailyStandup.setTeam(team);
        dailyStandup.setDeveloper(developer);
        dailyStandup.setStandupDate(LocalDate.now());
        dailyStandup.setYesterdayWork(request.getYesterdayWork());
        dailyStandup.setTodayPlan(request.getTodayPlan());
        dailyStandup.setBlockers(request.getBlockers());
 
        return dailyStandupRepository.save(dailyStandup);
    }
 
    public Object getDashboard() {
        String username = SecurityContextHolder.getContext().getAuthentication().getName();
        return Map.of("role", "SCRUM_MASTER", "message", "Welcome, " + username);
    }
 
    public List<Team> getTeams() {
        return teamRepository.findAll();
    }
 
    public List<User> getDevelopers() {
        return userRepository.findByRole(Role.DEVELOPER);
    }
 
//    public Object addBlockerSolution(Long standupId, String blockerSolution) {
//        return dailyStandupRepository.addBlockerSolution(standupId, blockerSolution);
//    }
 
    
    @Transactional
    public void addBlockerSolution(Long standupId, String blockerSolution) {
        DailyStandup standup = dailyStandupRepository.findById(standupId)
                .orElseThrow(() -> new ResourceNotFoundException("Standup not found"));
     
        standup.setBlockerSolution(blockerSolution);
        dailyStandupRepository.save(standup);
    }
     
    
    public Team createTeam(TeamRequest request) {
        User scrumMaster = userRepository.findById(request.getScrumMasterId())
                .orElseThrow(() -> new ResourceNotFoundException("Scrum master not found"));
 
        if (scrumMaster.getRole() != Role.SCRUM_MASTER) {
            throw new InvalidRequestException("Selected user is not a scrum master");
        }
 
        Team team = new Team();
        team.setName(request.getName());
        team.setScrumMaster(scrumMaster);
 
        return teamRepository.save(team);
    }
 
    public List<Team> getAllTeams() {
        return teamRepository.findAll();
    }
 
    public List<User> getScrumMasters() {
        return userRepository.findByRole(Role.SCRUM_MASTER);
    }
    
    
   
     
}