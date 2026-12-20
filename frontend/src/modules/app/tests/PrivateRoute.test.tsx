import { render, screen } from "@testing-library/react";
import { Provider } from "react-redux";
import { MemoryRouter, Route, Routes } from "react-router-dom";
import { PrivateRoute } from "../components/PrivateRoute";
import { createTestStore } from "../../testing/tests-environment";

const renderAt = (store: ReturnType<typeof createTestStore>) =>
  render(
    <Provider store={store}>
      <MemoryRouter initialEntries={["/events/new"]}>
        <Routes>
          <Route path="/events/new" element={<PrivateRoute><p>Formulaire</p></PrivateRoute>} />
          <Route path="/login" element={<p>Page connexion</p>} />
        </Routes>
      </MemoryRouter>
    </Provider>
  );

const authState = (user: any) => ({
  user,
  sessionChecked: true,
  sessionMessage: null,
  loginStatus: "idle" as const,
  loginError: null,
  registerStatus: "idle" as const,
  registerError: null,
});

describe("PrivateRoute", () => {
  it("redirige vers /login si personne n'est connecté", () => {
    renderAt(createTestStore({ initialState: { auth: authState(null) } }));
    expect(screen.getByText("Page connexion")).toBeInTheDocument();
  });

  it("affiche la page si l'utilisateur est connecté", () => {
    renderAt(createTestStore({ initialState: { auth: authState({ id: "1", firstName: "A", lastName: "B", email: "a@b.fr", role: "organizer" }) } }));
    expect(screen.getByText("Formulaire")).toBeInTheDocument();
  });
});
