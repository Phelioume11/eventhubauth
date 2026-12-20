import { ApiError } from "../../../app/http-client";
import { sessionExpired } from "../../../auth/core/session-expired.action";
import { createAppAsyncThunk } from "../../../store/create-app-thunk";

export const PAGE_SIZE = 10;

export const fetchEvents = createAppAsyncThunk(
  "events/fetch",
  async (page: number, { extra, dispatch, rejectWithValue }) => {
    try {
      return await extra.eventGateway.list(page, PAGE_SIZE);
    } catch (e) {
      if (e instanceof ApiError && e.status === 401) {
        dispatch(sessionExpired());
      }
      return rejectWithValue((e as Error).message);
    }
  }
);
