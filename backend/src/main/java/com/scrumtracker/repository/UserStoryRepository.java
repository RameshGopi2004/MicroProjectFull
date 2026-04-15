package com.scrumtracker.repository;
 
import java.util.List;
import java.util.Optional;

import org.springframework.data.jpa.repository.JpaRepository;

import com.scrumtracker.entity.UserStory;
 
public interface UserStoryRepository extends JpaRepository<UserStory, Long> {
    List<UserStory> findByDeveloperId(Long developerId);
    List<UserStory> findBySprintBacklogId(Long backlogId);
    Optional<UserStory> findByIdAndDeveloperId(Long storyId, Long developerId);
}

