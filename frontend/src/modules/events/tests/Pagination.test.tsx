import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { Pagination } from "../react/components/Pagination";

describe("Pagination", () => {
  it("désactive Précédent sur la première page", () => {
    render(<Pagination page={1} totalPages={3} onPrevious={vi.fn()} onNext={vi.fn()} />);
    expect(screen.getByRole("button", { name: "Précédent" })).toBeDisabled();
    expect(screen.getByRole("button", { name: "Suivant" })).toBeEnabled();
    expect(screen.getByText("Page 1 sur 3")).toBeInTheDocument();
  });

  it("désactive Suivant sur la dernière page", () => {
    render(<Pagination page={3} totalPages={3} onPrevious={vi.fn()} onNext={vi.fn()} />);
    expect(screen.getByRole("button", { name: "Suivant" })).toBeDisabled();
  });

  it("appelle onNext au clic sur Suivant", async () => {
    const onNext = vi.fn();
    render(<Pagination page={1} totalPages={3} onPrevious={vi.fn()} onNext={onNext} />);
    await userEvent.click(screen.getByRole("button", { name: "Suivant" }));
    expect(onNext).toHaveBeenCalled();
  });
});
