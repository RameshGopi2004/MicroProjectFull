package com.scrumtracker.controller;
 
import static org.mockito.Mockito.doNothing;
import static org.mockito.Mockito.when;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.delete;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.get;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.content;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.jsonPath;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.status;

import java.util.List;

import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.autoconfigure.web.servlet.AutoConfigureMockMvc;
import org.springframework.boot.test.autoconfigure.web.servlet.WebMvcTest;
import org.springframework.boot.test.mock.mockito.MockBean;
import org.springframework.security.web.AuthenticationEntryPoint;
import org.springframework.security.web.access.AccessDeniedHandler;
import org.springframework.test.web.servlet.MockMvc;

import com.fasterxml.jackson.databind.ObjectMapper;
import com.scrumtracker.dto.DashboardResponse;
import com.scrumtracker.entity.Team;
import com.scrumtracker.entity.User;
import com.scrumtracker.security.JwtAuthenticationFilter;
import com.scrumtracker.service.AdminService;
import com.scrumtracker.service.DashboardService;
 
@WebMvcTest(AdminController.class)
@AutoConfigureMockMvc(addFilters = false)
class AdminControllerTest {
 
    @Autowired
    private MockMvc mockMvc;
 
    @Autowired
    private ObjectMapper objectMapper;
 
    @MockBean
    private AdminService adminService;
 
    @MockBean
    private DashboardService dashboardService;
 
    @MockBean
    private JwtAuthenticationFilter jwtAuthenticationFilter;
 
    @MockBean
    private AuthenticationEntryPoint authenticationEntryPoint;
 
    @MockBean
    private AccessDeniedHandler accessDeniedHandler;
 

    @Test
    void dashboard_shouldReturn200() throws Exception {
        when(dashboardService.adminDashboard()).thenReturn(new DashboardResponse());
 
        mockMvc.perform(get("/admin/dashboard"))
                .andExpect(status().isOk());
    }

    @Test
    void getUsers_shouldReturnUserList() throws Exception {
        User user = new User();
        user.setId(1L);
        user.setName("Santhosh");
 
        when(adminService.getAllUsers()).thenReturn(List.of(user));
 
        mockMvc.perform(get("/admin/users"))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$[0].id").value(1))
                .andExpect(jsonPath("$[0].name").value("Santhosh"));
    }
 

    @Test
    void deleteUser_shouldReturnSuccessMessage() throws Exception {
        doNothing().when(adminService).deleteUser(1L);
 
        mockMvc.perform(delete("/admin/users/1"))
                .andExpect(status().isOk())
                .andExpect(content().string("User deleted successfully"));
    }
 

    @Test
    void getTeams_shouldReturnTeamList() throws Exception {
        Team team = new Team();
        team.setId(1L);
        team.setName("Team Alpha");
 
        when(adminService.getAllTeams()).thenReturn(List.of(team));
 
        mockMvc.perform(get("/admin/teams"))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$[0].id").value(1))
                .andExpect(jsonPath("$[0].name").value("Team Alpha"));
    }
}