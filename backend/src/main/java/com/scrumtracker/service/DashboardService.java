package com.scrumtracker.service;

import com.scrumtracker.dto.DashboardResponse;
import org.springframework.stereotype.Service;

@Service
public class DashboardService {
    public DashboardResponse adminDashboard() {
        return new DashboardResponse("ADMIN", "Admin dashboard loaded successfully");
    }

    public DashboardResponse scrumDashboard() {
        return new DashboardResponse("SCRUM_MASTER", "Scrum master dashboard loaded successfully");
    }
}
