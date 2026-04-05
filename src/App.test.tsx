import { render, screen } from "@testing-library/react";
import App from "./App";

test("renderiza o título e o formulário de login", () => {
  render(<App />);
  expect(screen.getByRole("heading", { name: /dio bank/i })).toBeInTheDocument();
  expect(screen.getByPlaceholderText(/email/i)).toBeInTheDocument();
  expect(screen.getByPlaceholderText(/senha/i)).toBeInTheDocument();
  expect(screen.getByRole("button", { name: /entrar/i })).toBeInTheDocument();
});
