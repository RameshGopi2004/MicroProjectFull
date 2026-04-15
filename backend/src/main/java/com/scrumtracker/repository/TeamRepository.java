package com.scrumtracker.repository;

import java.util.List;

import org.springframework.data.jpa.repository.JpaRepository;

import com.scrumtracker.entity.Team;

public interface TeamRepository extends JpaRepository<Team, Long> {
	List<Team> findAll();

	List<Team> findByMembers_Id(Long userId);
}
