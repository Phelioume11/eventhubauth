import { ApiError } from "../../../app/http-client";
import { sessionExpired } from "../../../auth/core/session-expired.action";
import { createAppAsyncThunk } from "../../../store/create-app-thunk";
import type { EventModel } from "../model/event.model";

export const createEvent = createAppAsyncThunk(
  "events/create",
  async (data: EventModel.CreateData, { extra, dispatch, rejectWithValue }) => {
    try {
      return await extra.eventGateway.create(data);
    } catch (e) {
      if (e instanceof ApiError && e.status === 401) {
        dispatch(sessionExpired());
      }
      return rejectWithValue((e as Error).message);
    }
  }
);

export const fetchEventOptions = createAppAsyncThunk("events/options", async (_, { extra }) => {
  const [categories, venues] = await Promise.all([extra.eventGateway.categories(), extra.eventGateway.venues()]);
  return { categories, venues };
});
