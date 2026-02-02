import { configureStore } from "@reduxjs/toolkit";
import recordSlice from "../Redux/recordSlice";

export const store = configureStore({
  reducer: {
    records: recordSlice,
  },
});
