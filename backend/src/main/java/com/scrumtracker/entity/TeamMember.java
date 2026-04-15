package com.scrumtracker.entity;

import com.fasterxml.jackson.annotation.JsonIgnoreProperties;
import jakarta.persistence.*;

@Entity
@Table(name = "team_members")
public class TeamMember {

	@Id
	@GeneratedValue(strategy = GenerationType.IDENTITY)
	private Long id;

	@ManyToOne(fetch = FetchType.EAGER)
	@JoinColumn(name = "team_id", nullable = false)
	@JsonIgnoreProperties({ "hibernateLazyInitializer", "handler", "teamMembers" })
	private Team team;

	@ManyToOne(fetch = FetchType.EAGER)
	@JoinColumn(name = "developer_id", nullable = false)
	@JsonIgnoreProperties({ "hibernateLazyInitializer", "handler", "password" })
	private User developer;

	public TeamMember() {
	}

	public Long getId() {
		return id;
	}

	public Team getTeam() {
		return team;
	}

	public void setTeam(Team team) {
		this.team = team;
	}

	public User getDeveloper() {
		return developer;
	}

	public void setDeveloper(User developer) {
		this.developer = developer;
	}

	public void setId(Long id) {
		this.id = id;
	}
}