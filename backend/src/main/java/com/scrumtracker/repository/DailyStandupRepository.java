package com.scrumtracker.repository;
 
import java.util.List;
 
import org.springframework.data.jpa.repository.JpaRepository;
 
import com.scrumtracker.entity.DailyStandup;
 
public interface DailyStandupRepository extends JpaRepository<DailyStandup, Long> {
    List<DailyStandup> findByTeamId(Long teamId);
    List<DailyStandup> findByDeveloperId(Long developerId);
}