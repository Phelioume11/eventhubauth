import { render } from "@testing-library/react";
import type { ReactElement } from "react";
import { Provider } from "react-redux";
import { MemoryRouter, Route, Routes } from "react-router-dom";
import type { AppStore } from "../store/store";

export const renderWithStore = (ui: ReactElement, store: AppStore) =>
    render(
        <Provider store={store}>
            <MemoryRouter>
                <Routes>
                    <Route path="/" element={ui} />
                    <Route path="/login" element={<p>Page connexion</p>} />
                    <Route path="/profile" element={<p>Page profil</p>} />
                    <Route path="/events" element={<p>Page événements</p>} />
                </Routes>
            </MemoryRouter>
        </Provider>
    );
