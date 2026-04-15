package com.scrumtracker.dto;
 
import jakarta.validation.constraints.NotBlank;
 
public class BlockerSolutionRequest {
 
    @NotBlank(message = "Blocker solution is required")
    private String blockerSolution;
 
    public BlockerSolutionRequest() {
    }
 
    public String getBlockerSolution() {
        return blockerSolution;
    }
 
    public void setBlockerSolution(String blockerSolution) {
        this.blockerSolution = blockerSolution;
    }
}