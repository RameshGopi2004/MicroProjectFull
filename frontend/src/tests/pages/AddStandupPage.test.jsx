import { render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import AddStandupPage from "../../pages/developer/AddStandupPage";
import * as developerApi from "../../api/developerApi";
 
vi.mock("../../api/developerApi", () => ({
  getDeveloperTeams: vi.fn(),
  addDeveloperStandup: vi.fn(),
}));
 
describe("AddStandupPage", () => {
  test("loads teams and displays them in dropdown", async () => {
    developerApi.getDeveloperTeams.mockResolvedValue({
      data: [{ id: 1, name: "Team Alpha" }],
    });
 
    render(<AddStandupPage />);
 
    expect(await screen.findByText("Team Alpha")).toBeInTheDocument();
  });
 
  test("shows error when teams fail to load", async () => {
    developerApi.getDeveloperTeams.mockRejectedValue({
      response: { data: { message: "Failed to load teams" } },
    });
 
    render(<AddStandupPage />);
 
    expect(await screen.findByText(/failed to load teams/i)).toBeInTheDocument();
  });
 
  test("submits standup successfully", async () => {
    const user = userEvent.setup();
 
    developerApi.getDeveloperTeams.mockResolvedValue({
      data: [{ id: 1, name: "Team Alpha" }],
    });
 
    developerApi.addDeveloperStandup.mockResolvedValue({ data: {} });
 
    render(<AddStandupPage />);
 
    await screen.findByText("Team Alpha");
 
    await user.selectOptions(screen.getByRole("combobox"), "1");
    await user.type(screen.getByPlaceholderText(/what did you do yesterday/i), "Fixed login");
    await user.type(screen.getByPlaceholderText(/what will you do today/i), "Work on dashboard");
    await user.type(screen.getByPlaceholderText(/any blockers/i), "None");
 
    await user.click(screen.getByRole("button", { name: /submit standup/i }));
 
    await waitFor(() => {
      expect(developerApi.addDeveloperStandup).toHaveBeenCalledWith({
        teamId: 1,
        yesterdayWork: "Fixed login",
        todayPlan: "Work on dashboard",
        blockers: "None",
      });
    });
 
    expect(await screen.findByText(/standup submitted successfully/i)).toBeInTheDocument();
  });
});