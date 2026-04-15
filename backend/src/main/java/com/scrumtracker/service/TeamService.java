package com.scrumtracker.service;
 
import com.scrumtracker.entity.Team;
import com.scrumtracker.entity.TeamMember;
import com.scrumtracker.entity.User;
import com.scrumtracker.exception.ResourceNotFoundException;
import com.scrumtracker.repository.TeamMemberRepository;
import com.scrumtracker.repository.UserRepository;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.stereotype.Service;
 
import java.util.List;
import java.util.stream.Collectors;
 
@Service
public class TeamService {
 
    private final TeamMemberRepository teamMemberRepository;
    private final UserRepository userRepository;
 
    public TeamService(TeamMemberRepository teamMemberRepository,
                       UserRepository userRepository) {
        this.teamMemberRepository = teamMemberRepository;
        this.userRepository = userRepository;
    }
 
    public List<Team> getTeamsForLoggedInDeveloper() {
        String email = SecurityContextHolder.getContext().getAuthentication().getName();
 
        User developer = userRepository.findByEmail(email)
                .orElseThrow(() -> new ResourceNotFoundException("Developer not found"));
 
        List<TeamMember> memberships = teamMemberRepository.findByDeveloper_Id(developer.getId());
 
        return memberships.stream()
                .map(TeamMember::getTeam)
                .collect(Collectors.toList());
    }
}