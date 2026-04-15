package com.scrumtracker.repository;
 
import com.scrumtracker.entity.TeamMember;
import org.springframework.data.jpa.repository.JpaRepository;
 
import java.util.List;
import java.util.Optional;
 
public interface TeamMemberRepository extends JpaRepository<TeamMember, Long> {
 
    Optional<TeamMember> findByTeam_IdAndDeveloper_Id(Long teamId, Long developerId);
 
    List<TeamMember> findByTeam_Id(Long teamId);
 
    List<TeamMember> findByDeveloper_Id(Long developerId);
}