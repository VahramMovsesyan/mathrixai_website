import { createSlice, PayloadAction } from "@reduxjs/toolkit";

import { Locales } from "src/shared/config";

import { initialState } from "../config/constants";

const localesSlice = createSlice({
  name: "locales",
  initialState,
  reducers: {
    changeLocale: (state, action: PayloadAction<Locales>) => {
      state.locale = action.payload;
    },
  },
});

export const { actions } = localesSlice;

export default localesSlice.reducer;
