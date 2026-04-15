import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import StandupForm from "../../components/forms/StandupForm";
 
describe("StandupForm", () => {
  const teams = [
    { id: 1, name: "Team Alpha" },
    { id: 2, name: "Team Beta" },
  ];
 
  test("renders all standup form fields", () => {
    render(<StandupForm teams={teams} onSubmit={() => {}} loading={false} />);
 
    expect(screen.getByText(/team/i)).toBeInTheDocument();
    expect(screen.getByPlaceholderText(/what did you do yesterday/i)).toBeInTheDocument();
    expect(screen.getByPlaceholderText(/what will you do today/i)).toBeInTheDocument();
    expect(screen.getByPlaceholderText(/any blockers/i)).toBeInTheDocument();
    expect(screen.getByRole("button", { name: /submit standup/i })).toBeInTheDocument();
  });
 
  test("submits standup form with correct data", async () => {
    const user = userEvent.setup();
    const onSubmit = vi.fn();
 
    render(<StandupForm teams={teams} onSubmit={onSubmit} loading={false} />);
 
    await user.selectOptions(screen.getByRole("combobox"), "1");
    await user.type(screen.getByPlaceholderText(/what did you do yesterday/i), "Worked on login");
    await user.type(screen.getByPlaceholderText(/what will you do today/i), "Fix bugs");
    await user.type(screen.getByPlaceholderText(/any blockers/i), "No blockers");
 
    await user.click(screen.getByRole("button", { name: /submit standup/i }));
 
    expect(onSubmit).toHaveBeenCalledWith({
      teamId: 1,
      yesterdayWork: "Worked on login",
      todayPlan: "Fix bugs",
      blockers: "No blockers",
    });
  });
 
  test("submit button is disabled while loading", () => {
    render(<StandupForm teams={teams} onSubmit={() => {}} loading={true} />);
    expect(screen.getByRole("button")).toBeDisabled();
  });
});