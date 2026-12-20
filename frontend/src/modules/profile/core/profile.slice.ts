import { createSlice } from "@reduxjs/toolkit";
import { updateProfile } from "./usecases/update-profile.usecase";

type ProfileState = {
  status: "idle" | "loading" | "success" | "error";
  error: string | null;
};

const initialState: ProfileState = { status: "idle", error: null };

const profileSlice = createSlice({
  name: "profile",
  initialState,
  reducers: {
    resetProfileStatus: () => initialState,
  },
  extraReducers: (builder) => {
    builder.addCase(updateProfile.pending, (state) => {
      state.status = "loading";
      state.error = null;
    });
    builder.addCase(updateProfile.fulfilled, (state) => {
      state.status = "success";
    });
    builder.addCase(updateProfile.rejected, (state, action) => {
      state.status = "error";
      state.error = action.payload ?? "Erreur";
    });
  },
});

export const { resetProfileStatus } = profileSlice.actions;
export const profileReducer = profileSlice.reducer;
