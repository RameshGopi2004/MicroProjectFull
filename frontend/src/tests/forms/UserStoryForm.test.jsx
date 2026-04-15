import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import UserStoryForm from "../../components/forms/UserStoryForm";
 
describe("UserStoryForm", () => {
  const developers = [
    { id: 1, name: "Dev One", email: "dev1@test.com" },
  ];
 
  const backlogs = [
    { id: 10, title: "Sprint 1" },
  ];
 
  test("renders user story form fields", () => {
    render(
      <UserStoryForm
        developers={developers}
        backlogs={backlogs}
        onSubmit={() => {}}
        loading={false}
      />
    );
 
    expect(screen.getByPlaceholderText(/story title/i)).toBeInTheDocument();
    expect(screen.getByPlaceholderText(/story description/i)).toBeInTheDocument();
    expect(screen.getByRole("button", { name: /assign story/i })).toBeInTheDocument();
  });
 
  test("submits user story form correctly", async () => {
    const user = userEvent.setup();
    const onSubmit = vi.fn();
 
    render(
      <UserStoryForm
        developers={developers}
        backlogs={backlogs}
        onSubmit={onSubmit}
        loading={false}
      />
    );
 
    await user.type(screen.getByPlaceholderText(/story title/i), "Build login page");
    await user.type(screen.getByPlaceholderText(/story description/i), "Connect login UI");
 
    const selects = screen.getAllByRole("combobox");
    await user.selectOptions(selects[0], "TODO");
    await user.selectOptions(selects[1], "10");
    await user.selectOptions(selects[2], "1");
 
    await user.click(screen.getByRole("button", { name: /assign story/i }));
 
    expect(onSubmit).toHaveBeenCalledWith({
      title: "Build login page",
      description: "Connect login UI",
      status: "TODO",
      backlogId: 10,
      developerId: 1,
    });
  });
 
  test("assign button is disabled when loading", () => {
    render(
      <UserStoryForm
        developers={developers}
        backlogs={backlogs}
        onSubmit={() => {}}
        loading={true}
      />
    );
 
    expect(screen.getByRole("button")).toBeDisabled();
  });
});