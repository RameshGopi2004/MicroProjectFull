package com.scrumtracker.controller;
 
import static org.mockito.ArgumentMatchers.any;
import static org.mockito.ArgumentMatchers.eq;
import static org.mockito.Mockito.when;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.get;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.post;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.jsonPath;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.status;

import java.util.List;

import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.autoconfigure.web.servlet.WebMvcTest;
import org.springframework.boot.test.mock.mockito.MockBean;
import org.springframework.http.MediaType;
import org.springframework.security.test.context.support.WithMockUser;
import org.springframework.security.web.AuthenticationEntryPoint;
import org.springframework.test.web.servlet.MockMvc;

import com.fasterxml.jackson.databind.ObjectMapper;
import com.scrumtracker.dto.DailyStandupRequest;
import com.scrumtracker.dto.DashboardResponse;
import com.scrumtracker.entity.DailyStandup;
import com.scrumtracker.entity.Team;
import com.scrumtracker.entity.UserStory;
import com.scrumtracker.security.JwtAuthenticationFilter;
import com.scrumtracker.service.DeveloperService;
import com.scrumtracker.service.TeamService;
 
@WebMvcTest(DeveloperController.class)
class DeveloperControllerTest {
 
    @Autowired
    private MockMvc mockMvc;
 
    @Autowired
    private ObjectMapper objectMapper;
 
    @MockBean
    private DeveloperService developerService;
 
    @MockBean
    private TeamService teamService;
 
    @MockBean
    private JwtAuthenticationFilter jwtAuthenticationFilter;
 
    @MockBean
    private AuthenticationEntryPoint authenticationEntryPoint;
 
 
    @Test
    @WithMockUser
    void dashboard_shouldReturn200() throws Exception {
        when(developerService.getDashboard())
                .thenReturn(new DashboardResponse());
 
        mockMvc.perform(get("/developer/dashboard"))
                .andExpect(status().isOk());
    }
 
    @Test
    @WithMockUser(username = "santhosh@test.com")
    void getAssignedStories_shouldReturnStories() throws Exception {
        UserStory story = new UserStory();
        story.setId(1L);
        story.setTitle("Build login page");
 
        when(developerService.getAssignedStories("santhosh@test.com"))
                .thenReturn(List.of(story));
 
        mockMvc.perform(get("/developer/stories"))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$[0].id").value(1))
                .andExpect(jsonPath("$[0].title").value("Build login page"));
    }
 
    @Test
    @WithMockUser(username = "santhosh@test.com")
    void addStandup_shouldReturnSavedStandup() throws Exception {
        DailyStandupRequest request = new DailyStandupRequest();
        request.setTeamId(1L);
        request.setYesterdayWork("Fixed bugs");
        request.setTodayPlan("Work on stories");
        request.setBlockers("No blockers");
 
        DailyStandup standup = new DailyStandup();
        standup.setId(5L);
 
        when(developerService.addStandup(
                eq("santhosh@test.com"),
                any(DailyStandupRequest.class)))
                .thenReturn(standup);
 
        mockMvc.perform(post("/developer/standups")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(objectMapper.writeValueAsString(request)))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.id").value(5));
    }
 
    @Test
    @WithMockUser
    void getDeveloperTeams_shouldReturnTeamList() throws Exception {
        Team team = new Team();
        team.setId(1L);
        team.setName("Team Alpha");
 
        when(teamService.getTeamsForLoggedInDeveloper())
                .thenReturn(List.of(team));
 
        mockMvc.perform(get("/developer/teams"))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$[0].id").value(1))
                .andExpect(jsonPath("$[0].name").value("Team Alpha"));
    }
}