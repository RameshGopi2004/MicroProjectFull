package com.scrumtracker.controller;
 
import com.fasterxml.jackson.databind.ObjectMapper;
import com.scrumtracker.dto.*;
import com.scrumtracker.entity.*;
import com.scrumtracker.security.JwtAuthenticationFilter;
import com.scrumtracker.security.CustomAccessDeniedHandler;
import com.scrumtracker.service.DashboardService;
import com.scrumtracker.service.ScrumMasterService;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.autoconfigure.web.servlet.WebMvcTest;
import org.springframework.boot.test.mock.mockito.MockBean;
import org.springframework.http.MediaType;
import org.springframework.security.web.AuthenticationEntryPoint;
import org.springframework.security.test.context.support.WithMockUser;
import org.springframework.test.web.servlet.MockMvc;
 
import java.util.List;
 
import static org.mockito.ArgumentMatchers.any;
import static org.mockito.ArgumentMatchers.eq;
import static org.mockito.Mockito.doNothing;
import static org.mockito.Mockito.when;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.*;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.*;
 
@WebMvcTest(ScrumMasterController.class)
class ScrumMasterControllerTest {
 
    @Autowired
    private MockMvc mockMvc;
 
    @Autowired
    private ObjectMapper objectMapper;
 
    // ── Service mocks ─────────────────────────────────────────────────
    @MockBean
    private ScrumMasterService scrumMasterService;
 
    @MockBean
    private DashboardService dashboardService;
 
    // ── SecurityConfig dependency mocks (fixes ApplicationContext error)
    @MockBean
    private JwtAuthenticationFilter jwtAuthenticationFilter;
 
    @MockBean
    private AuthenticationEntryPoint authenticationEntryPoint;
 
    @MockBean
    private CustomAccessDeniedHandler accessDeniedHandler;
 
 
    // ── TEST 1: GET /scrum/dashboard ──────────────────────────────────
    @Test
    @WithMockUser(roles = "SCRUM_MASTER")
    void dashboard_shouldReturn200() throws Exception {
        when(dashboardService.scrumDashboard())
                .thenReturn(new DashboardResponse());
 
        mockMvc.perform(get("/scrum/dashboard"))
                .andExpect(status().isOk());
    }
 
    // ── TEST 2: GET /scrum/teams ───────────────────────────────────────
    @Test
    @WithMockUser(roles = "SCRUM_MASTER")
    void getTeams_shouldReturnTeamList() throws Exception {
        Team team = new Team();
        team.setId(1L);
        team.setName("Team Alpha");
 
        when(scrumMasterService.getTeams())
                .thenReturn(List.of(team));
 
        mockMvc.perform(get("/scrum/teams"))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$[0].id").value(1))
                .andExpect(jsonPath("$[0].name").value("Team Alpha"));
    }
 
    // ── TEST 3: POST /scrum/teams ──────────────────────────────────────
    @Test
    @WithMockUser(roles = "SCRUM_MASTER")
    void createTeam_shouldReturnCreatedTeam() throws Exception {
        TeamRequest request = new TeamRequest();
        request.setName("Team Beta");
 
        Team team = new Team();
        team.setId(2L);
        team.setName("Team Beta");
 
        when(scrumMasterService.createTeam(any(TeamRequest.class)))
                .thenReturn(team);
 
        mockMvc.perform(post("/scrum/teams")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(objectMapper.writeValueAsString(request)))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.id").value(2))
                .andExpect(jsonPath("$.name").value("Team Beta"));
    }
 
    // ── TEST 4: POST /scrum/team-members ──────────────────────────────
    @Test
    @WithMockUser(roles = "SCRUM_MASTER")
    void addDeveloperToTeam_shouldReturnTeamMember() throws Exception {
        TeamMemberRequest request = new TeamMemberRequest();
        request.setTeamId(1L);
        request.setDeveloperId(2L);
 
        TeamMember member = new TeamMember();
        member.setId(10L);
 
        when(scrumMasterService.addDeveloperToTeam(any(TeamMemberRequest.class)))
                .thenReturn(member);
 
        mockMvc.perform(post("/scrum/team-members")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(objectMapper.writeValueAsString(request)))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.id").value(10));
    }
 
    // ── TEST 5: DELETE /scrum/teams/{teamId}/members/{developerId} ────
    @Test
    @WithMockUser(roles = "SCRUM_MASTER")
    void removeTeamMember_shouldReturnSuccessMessage() throws Exception {
        doNothing().when(scrumMasterService).removeTeamMember(1L, 2L);
 
        mockMvc.perform(delete("/scrum/teams/1/members/2"))
                .andExpect(status().isOk())
                .andExpect(content().string("Developer removed from team successfully"));
    }
 
    @Test
    @WithMockUser(roles = "SCRUM_MASTER")
    void getTeamStandups_shouldReturnStandupList() throws Exception {
        DailyStandup standup = new DailyStandup();
        standup.setId(1L);
 
        when(scrumMasterService.getTeamStandups(1L))
                .thenReturn(List.of(standup));
 
        mockMvc.perform(get("/scrum/teams/1/standups"))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$[0].id").value(1));
    }
 
    @Test
    @WithMockUser(roles = "SCRUM_MASTER")
    void addBlockerSolution_shouldReturnSuccessMessage() throws Exception {
        BlockerSolutionRequest request = new BlockerSolutionRequest();
        request.setBlockerSolution("Restart Jenkins pipeline");
 
        doNothing().when(scrumMasterService)
                .addBlockerSolution(eq(1L), eq("Restart Jenkins pipeline"));
 
        mockMvc.perform(put("/scrum/standups/1/solution")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(objectMapper.writeValueAsString(request)))
                .andExpect(status().isOk())
                .andExpect(content().string("Blocker solution saved successfully"));
    }
}