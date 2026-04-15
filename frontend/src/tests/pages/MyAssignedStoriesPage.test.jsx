import { render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import MyAssignedStoriesPage from "../../pages/developer/MyAssignedStoriesPage";
import * as developerApi from "../../api/developerApi";
 
vi.mock("../../api/developerApi", () => ({
  getAssignedStories: vi.fn(),
  updateAssignedStoryStatus: vi.fn(),
}));
 
describe("MyAssignedStoriesPage", () => {
  test("loads and displays assigned stories", async () => {
    developerApi.getAssignedStories.mockResolvedValue({
      data: [
        {
          id: 1,
          title: "Implement login page",
          description: "Connect react page to backend",
          status: "TODO",
          sprintBacklog: { title: "Sprint 1" },
        },
      ],
    });
 
    developerApi.updateAssignedStoryStatus.mockResolvedValue({
      data: {
        id: 1,
        title: "Implement login page",
        description: "Connect react page to backend",
        status: "DONE",
        sprintBacklog: { title: "Sprint 1" },
      },
    });
 
    render(<MyAssignedStoriesPage />);
 
    expect(await screen.findByText(/implement login page/i)).toBeInTheDocument();
    expect(screen.getByText(/connect react page to backend/i)).toBeInTheDocument();
    expect(screen.getByDisplayValue("TODO")).toBeInTheDocument();
  });
 
  test("updates assigned story status", async () => {
    const user = userEvent.setup();
 
    developerApi.getAssignedStories.mockResolvedValue({
      data: [
        {
          id: 1,
          title: "Implement login page",
          description: "Connect react page to backend",
          status: "TODO",
          sprintBacklog: { title: "Sprint 1" },
        },
      ],
    });
 
    developerApi.updateAssignedStoryStatus.mockResolvedValue({
      data: {
        id: 1,
        title: "Implement login page",
        description: "Connect react page to backend",
        status: "DONE",
        sprintBacklog: { title: "Sprint 1" },
      },
    });
 
    render(<MyAssignedStoriesPage />);
 
    const statusSelect = await screen.findByDisplayValue("TODO");
    await user.selectOptions(statusSelect, "DONE");
 
    await waitFor(() => {
      expect(developerApi.updateAssignedStoryStatus).toHaveBeenCalledWith(1, "DONE");
    });
 
    expect(await screen.findByText(/story status updated successfully/i)).toBeInTheDocument();
  });
 
  test("shows fallback message when no stories exist", async () => {
    developerApi.getAssignedStories.mockResolvedValue({
      data: [],
    });
 
    render(<MyAssignedStoriesPage />);
 
    expect(await screen.findByText(/no assigned stories found/i)).toBeInTheDocument();
  });
});