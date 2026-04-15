package com.scrumtracker.repository;

import com.scrumtracker.entity.SprintBacklog;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface SprintBacklogRepository extends JpaRepository<SprintBacklog, Long> {
    List<SprintBacklog> findByTeamId(Long teamId);
}
