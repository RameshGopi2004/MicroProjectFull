package com.scrumtracker.service;
 
import com.scrumtracker.dto.DailyStandupRequest;
import com.scrumtracker.dto.DashboardResponse;
import com.scrumtracker.dto.UpdateStoryStatusRequest;
import com.scrumtracker.entity.DailyStandup;
import com.scrumtracker.entity.Team;
import com.scrumtracker.entity.TeamMember;
import com.scrumtracker.entity.User;
import com.scrumtracker.entity.UserStory;
import com.scrumtracker.exception.InvalidRequestException;
import com.scrumtracker.exception.ResourceNotFoundException;
import com.scrumtracker.repository.DailyStandupRepository;
import com.scrumtracker.repository.TeamMemberRepository;
import com.scrumtracker.repository.TeamRepository;
import com.scrumtracker.repository.UserRepository;
import com.scrumtracker.repository.UserStoryRepository;
import org.springframework.stereotype.Service;
 
import java.time.LocalDate;
import java.util.List;
import java.util.Set;
 
@Service
public class DeveloperService {
 
    private final UserRepository userRepository;
    private final UserStoryRepository userStoryRepository;
    private final DailyStandupRepository dailyStandupRepository;
    private final TeamRepository teamRepository;
    private final TeamMemberRepository teamMemberRepository;
 
    public DeveloperService(UserRepository userRepository,
                            UserStoryRepository userStoryRepository,
                            DailyStandupRepository dailyStandupRepository,
                            TeamRepository teamRepository,
                            TeamMemberRepository teamMemberRepository) {
        this.userRepository = userRepository;
        this.userStoryRepository = userStoryRepository;
        this.dailyStandupRepository = dailyStandupRepository;
        this.teamRepository = teamRepository;
        this.teamMemberRepository = teamMemberRepository;
    }
 
    public DashboardResponse getDashboard() {
        return new DashboardResponse("DEVELOPER", "Developer dashboard loaded successfully");
    }
 
    public List<UserStory> getAssignedStories(String email) {
        User user = userRepository.findByEmail(email)
                .orElseThrow(() -> new ResourceNotFoundException("Developer not found"));
        return userStoryRepository.findByDeveloperId(user.getId());
    }
 
    public UserStory updateStoryStatus(String email, Long storyId, UpdateStoryStatusRequest request) {
        User developer = userRepository.findByEmail(email)
                .orElseThrow(() -> new ResourceNotFoundException("Developer not found"));
 
        UserStory story = userStoryRepository.findByIdAndDeveloperId(storyId, developer.getId())
                .orElseThrow(() -> new ResourceNotFoundException("Assigned story not found"));
 
        Set<String> allowedStatuses = Set.of("TODO", "IN_PROGRESS", "DONE");
 
        if (!allowedStatuses.contains(request.getStatus())) {
            throw new InvalidRequestException("Invalid story status");
        }
 
        story.setStatus(request.getStatus());
        return userStoryRepository.save(story);
    }
 
    public DailyStandup addStandup(String email, DailyStandupRequest request) {
        User developer = userRepository.findByEmail(email)
                .orElseThrow(() -> new ResourceNotFoundException("Developer not found"));
 
        Team team = teamRepository.findById(request.getTeamId())
                .orElseThrow(() -> new ResourceNotFoundException("Team not found"));
 
        TeamMember membership = teamMemberRepository
                .findByTeam_IdAndDeveloper_Id(team.getId(), developer.getId())
                .orElseThrow(() -> new InvalidRequestException("Developer is not part of the selected team"));
 
        DailyStandup standup = new DailyStandup();
        standup.setDeveloper(membership.getDeveloper());
        standup.setTeam(team);
        standup.setStandupDate(LocalDate.now());
        standup.setYesterdayWork(request.getYesterdayWork());
        standup.setTodayPlan(request.getTodayPlan());
        standup.setBlockers(request.getBlockers());
 
        return dailyStandupRepository.save(standup);
    }
 
    public List<DailyStandup> getMyStandups(String email) {
        User developer = userRepository.findByEmail(email)
                .orElseThrow(() -> new ResourceNotFoundException("Developer not found"));
 
        return dailyStandupRepository.findByDeveloperId(developer.getId());
    }
}