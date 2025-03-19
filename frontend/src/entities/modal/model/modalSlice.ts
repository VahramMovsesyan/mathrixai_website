import { createSlice, PayloadAction } from "@reduxjs/toolkit";

import { ModalIDs } from "src/shared/config";

import { initialState } from "../config/constants";

const modalSlice = createSlice({
  name: "modal",
  initialState,
  reducers: {
    openModal: (state, action: PayloadAction<ModalIDs>) => {
      state[action.payload].open = true;
    },
    closeModal: (state, action: PayloadAction<ModalIDs>) => {
      state[action.payload].open = false;
    },
  },
});

export const { actions } = modalSlice;

export default modalSlice.reducer;
