import { createAsyncThunk } from "@reduxjs/toolkit";
import type { Dependencies } from "./dependencies";
import type { AppDispatch, AppState } from "./store";

export const createAppAsyncThunk = createAsyncThunk.withTypes<{
    state: AppState;
    dispatch: AppDispatch;
    extra: Dependencies;
    rejectValue: string;
}>();
