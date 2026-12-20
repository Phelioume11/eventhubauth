import { createSlice } from "@reduxjs/toolkit";
import type { EventModel } from "./model/event.model";
import { fetchEvents } from "./usecases/fetch-events.usecase";
import { createEvent, fetchEventOptions } from "./usecases/create-event.usecase";

type Status = "idle" | "loading" | "success" | "error";

type EventsState = {
  items: EventModel.Event[];
  page: number;
  totalPages: number;
  total: number;
  status: Status;
  error: string | null;
  createStatus: Status;
  createError: string | null;
  categories: EventModel.Category[];
  venues: EventModel.Venue[];
};

const initialState: EventsState = {
  items: [],
  page: 1,
  totalPages: 1,
  total: 0,
  status: "idle",
  error: null,
  createStatus: "idle",
  createError: null,
  categories: [],
  venues: [],
};

const eventsSlice = createSlice({
  name: "events",
  initialState,
  reducers: {
    resetCreate: (state) => {
      state.createStatus = "idle";
      state.createError = null;
    },
  },
  extraReducers: (builder) => {
    builder.addCase(fetchEvents.pending, (state, action) => {
      state.status = "loading";
      state.error = null;
      state.page = action.meta.arg;
    });
    builder.addCase(fetchEvents.fulfilled, (state, action) => {
      state.status = "success";
      state.items = action.payload.items;
      state.page = action.payload.page;
      state.totalPages = action.payload.totalPages;
      state.total = action.payload.total;
    });
    builder.addCase(fetchEvents.rejected, (state, action) => {
      state.status = "error";
      state.error = action.payload ?? "Erreur";
    });
    builder.addCase(createEvent.pending, (state) => {
      state.createStatus = "loading";
      state.createError = null;
    });
    builder.addCase(createEvent.fulfilled, (state) => {
      state.createStatus = "success";
    });
    builder.addCase(createEvent.rejected, (state, action) => {
      state.createStatus = "error";
      state.createError = action.payload ?? "Erreur";
    });
    builder.addCase(fetchEventOptions.fulfilled, (state, action) => {
      state.categories = action.payload.categories;
      state.venues = action.payload.venues;
    });
  },
});

export const { resetCreate } = eventsSlice.actions;
export const eventsReducer = eventsSlice.reducer;
