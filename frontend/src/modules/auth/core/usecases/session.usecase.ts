import { createAppAsyncThunk } from "../../../store/create-app-thunk";

export const checkSession = createAppAsyncThunk("auth/checkSession", async (_, { extra }) => {
  try {
    return await extra.authGateway.me();
  } catch {
    return null;
  }
});

export const logoutUser = createAppAsyncThunk("auth/logout", async (_, { extra }) => {
  try {
    await extra.authGateway.logout();
  } catch {
    return;
  }
});
