import { createAppAsyncThunk } from "../../../store/create-app-thunk";

export const login = createAppAsyncThunk(
  "auth/login",
  async ({ email, password }: { email: string; password: string }, { extra, rejectWithValue }) => {
    if (!email || !password) {
      return rejectWithValue("Veuillez remplir tous les champs");
    }
    try {
      return await extra.authGateway.login(email, password);
    } catch (e) {
      return rejectWithValue((e as Error).message);
    }
  }
);
