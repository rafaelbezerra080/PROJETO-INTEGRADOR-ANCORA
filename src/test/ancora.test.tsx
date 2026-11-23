import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import type { ReactNode } from "react";
import { afterEach, describe, expect, it, vi } from "vitest";

const navigate = vi.fn();
vi.mock("@tanstack/react-router", () => ({
  Link: ({ children }: { children: ReactNode }) => <a>{children}</a>,
  useLocation: () => ({ href: "/autocuidado", pathname: "/autocuidado" }),
  useNavigate: () => navigate,
}));
vi.mock("@/features/auth/AuthProvider", () => ({
  useAuth: () => ({ user: null, loading: false, error: null, recovery: false }),
}));

import Autocuidado from "@/features/ancora/screens/Autocuidado";
import Diario from "@/features/ancora/screens/Diario";

const wrap = (ui: ReactNode) =>
  render(<QueryClientProvider client={new QueryClient()}>{ui}</QueryClientProvider>);
afterEach(() => { cleanup(); navigate.mockReset(); });

describe("Salvar exige conta", () => {
  it("diário pede login para quem não entrou", () => {
    wrap(<Diario />);
    expect(screen.queryByRole("heading", { name: "Diário emocional" })).toBeNull();
    expect(screen.getAllByText("Entrar ou criar conta").length).toBeGreaterThan(0);
  });

  it("escolher prática sem conta leva para o login", () => {
    wrap(<Autocuidado />);
    fireEvent.click(screen.getAllByRole("button", { name: "Escolher prática" })[0]!);
    expect(navigate).toHaveBeenCalledWith({ to: "/login", search: { redirect: "/autocuidado" } });
  });
});
