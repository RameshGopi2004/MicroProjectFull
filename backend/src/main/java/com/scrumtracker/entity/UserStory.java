package com.scrumtracker.entity;

import jakarta.persistence.*;

@Entity
@Table(name = "user_stories")
public class UserStory {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;
    private String title;
    private String description;
    private String status;

    @ManyToOne
    @JoinColumn(name = "backlog_id")
    private SprintBacklog sprintBacklog;

    @ManyToOne
    @JoinColumn(name = "developer_id")
    private User developer;

    public UserStory() {}

    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }
    public String getTitle() { return title; }
    public void setTitle(String title) { this.title = title; }
    public String getDescription() { return description; }
    public void setDescription(String description) { this.description = description; }
    public String getStatus() { return status; }
    public void setStatus(String status) { this.status = status; }
    public SprintBacklog getSprintBacklog() { return sprintBacklog; }
    public void setSprintBacklog(SprintBacklog sprintBacklog) { this.sprintBacklog = sprintBacklog; }
    public User getDeveloper() { return developer; }
    public void setDeveloper(User developer) { this.developer = developer; }
}
