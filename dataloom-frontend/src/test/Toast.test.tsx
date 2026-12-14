import { render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import Toast from "../Components/common/Toast";

describe("Toast", () => {
  it("renders string messages normally", () => {
    render(<Toast message="Upload succeeded" type="success" onDismiss={vi.fn()} />);
    expect(screen.getByRole("alert")).toHaveTextContent("Upload succeeded");
  });

  it("normalizes FastAPI 422 validation error arrays without crashing", () => {
    const validationArray = [
      { loc: ["body", "file"], msg: "Field required", type: "missing" },
      {
        loc: ["body", "projectName"],
        msg: "String should have at least 1 character",
        type: "string_too_short",
      },
    ];
    render(
      <Toast message={validationArray as unknown as string} type="error" onDismiss={vi.fn()} />,
    );
    expect(screen.getByRole("alert")).toHaveTextContent(
      "Field required; String should have at least 1 character",
    );
  });

  it("normalizes nested error objects without crashing", () => {
    render(
      <Toast
        message={{ msg: "Invalid file format" } as unknown as string}
        type="error"
        onDismiss={vi.fn()}
      />,
    );
    expect(screen.getByRole("alert")).toHaveTextContent("Invalid file format");
  });
});
