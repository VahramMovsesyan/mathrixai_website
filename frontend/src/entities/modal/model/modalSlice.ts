import { createSlice, PayloadAction } from "@reduxjs/toolkit";

import { initialState } from "../config/constants";

const modalSlice = createSlice({
  name: "modal",
  initialState,
  reducers: {
    openModal: (state) => {
      state.open = true;
    },
  },
});

export const { actions } = modalSlice;

export default modalSlice.reducer;
