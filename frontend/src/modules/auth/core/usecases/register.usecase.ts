import { createAppAsyncThunk } from "../../../store/create-app-thunk";
import type { UserModel } from "../model/user.model";

export const register = createAppAsyncThunk(
  "auth/register",
  async (data: UserModel.RegisterData, { extra, rejectWithValue }) => {
    try {
      return await extra.authGateway.register(data);
    } catch (e) {
      return rejectWithValue((e as Error).message);
    }
  }
);
