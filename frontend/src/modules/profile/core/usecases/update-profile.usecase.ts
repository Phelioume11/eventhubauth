import type { UserModel } from "../../../auth/core/model/user.model";
import { createAppAsyncThunk } from "../../../store/create-app-thunk";
import { ApiError } from "../../../app/http-client";
import { sessionExpired } from "../../../auth/core/session-expired.action";

export const updateProfile = createAppAsyncThunk(
  "profile/update",
  async (data: UserModel.ProfileData, { extra, getState, dispatch, rejectWithValue }) => {
    const user = getState().auth.user;
    if (!user) {
      return rejectWithValue("Vous devez être connecté");
    }
    if (!data.firstName.trim() || !data.lastName.trim()) {
      return rejectWithValue("Le prénom et le nom sont obligatoires");
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email)) {
      return rejectWithValue("Email invalide");
    }
    try {
      return await extra.profileGateway.update(user.id, data);
    } catch (e) {
      if (e instanceof ApiError && e.status === 401) {
        dispatch(sessionExpired());
      }
      return rejectWithValue((e as Error).message);
    }
  }
);
