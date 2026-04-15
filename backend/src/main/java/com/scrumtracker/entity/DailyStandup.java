package com.scrumtracker.entity;

import jakarta.persistence.*;

import java.time.LocalDate;

@Entity
@Table(name = "daily_standups")
public class DailyStandup {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private LocalDate standupDate;

    @Column(length = 1000)
    private String yesterdayWork;

    @Column(length = 1000)
    private String todayPlan;

    @Column(length = 1000)
    private String blockers;

    @ManyToOne(optional = false)
    @JoinColumn(name = "developer_id")
    private User developer;

    @ManyToOne(optional = false)
    @JoinColumn(name = "team_id")
    private Team team;
    
    @Column(length = 1000)
    private String blockerSolution;
    

    public String getBlockerSolution() {
		return blockerSolution;
	}

	public void setBlockerSolution(String blockerSolution) {
		this.blockerSolution = blockerSolution;
	}

	public DailyStandup() {}

    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }
    public LocalDate getStandupDate() { return standupDate; }
    public void setStandupDate(LocalDate standupDate) { this.standupDate = standupDate; }
    public String getYesterdayWork() { return yesterdayWork; }
    public void setYesterdayWork(String yesterdayWork) { this.yesterdayWork = yesterdayWork; }
    public String getTodayPlan() { return todayPlan; }
    public void setTodayPlan(String todayPlan) { this.todayPlan = todayPlan; }
    public String getBlockers() { return blockers; }
    public void setBlockers(String blockers) { this.blockers = blockers; }
    public User getDeveloper() { return developer; }
    public void setDeveloper(User developer) { this.developer = developer; }
    public Team getTeam() { return team; }
    public void setTeam(Team team) { this.team = team; }
}
