import { createSlice } from "@reduxjs/toolkit";
import type { UserModel } from "./model/user.model";
import { login } from "./usecases/login.usecase";
import { register } from "./usecases/register.usecase";
import { checkSession, logoutUser } from "./usecases/session.usecase";
import { sessionExpired } from "./session-expired.action";
import { updateProfile } from "../../profile/core/usecases/update-profile.usecase";

type Status = "idle" | "loading" | "success" | "error";

export type AuthState = {
  user: UserModel.User | null;
  sessionChecked: boolean;
  sessionMessage: string | null;
  loginStatus: Status;
  loginError: string | null;
  registerStatus: Status;
  registerError: string | null;
};

const initialState: AuthState = {
  user: null,
  sessionChecked: false,
  sessionMessage: null,
  loginStatus: "idle",
  loginError: null,
  registerStatus: "idle",
  registerError: null,
};

const authSlice = createSlice({
  name: "auth",
  initialState,
  reducers: {
    resetRegister: (state) => {
      state.registerStatus = "idle";
      state.registerError = null;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(sessionExpired, (state) => {
        state.user = null;
        state.loginStatus = "idle";
        state.sessionMessage = "Session expirée, reconnectez-vous";
      })
      .addCase(checkSession.fulfilled, (state, action) => {
        state.user = action.payload;
        state.sessionChecked = true;
      })
      .addCase(logoutUser.fulfilled, (state) => {
        state.user = null;
        state.loginStatus = "idle";
      })
      .addCase(login.pending, (state) => {
        state.loginStatus = "loading";
        state.loginError = null;
      })
      .addCase(login.fulfilled, (state, action) => {
        state.loginStatus = "success";
        state.user = action.payload;
        state.sessionMessage = null;
      })
      .addCase(login.rejected, (state, action) => {
        state.loginStatus = "error";
        state.loginError = action.payload ?? "Erreur inconnue";
      })
      .addCase(register.pending, (state) => {
        state.registerStatus = "loading";
        state.registerError = null;
      })
      .addCase(register.fulfilled, (state) => {
        state.registerStatus = "success";
      })
      .addCase(register.rejected, (state, action) => {
        state.registerStatus = "error";
        state.registerError = action.payload ?? "Erreur inconnue";
      })
      .addCase(updateProfile.fulfilled, (state, action) => {
        state.user = action.payload;
      });
  },
});

export const { resetRegister } = authSlice.actions;
export const authReducer = authSlice.reducer;
