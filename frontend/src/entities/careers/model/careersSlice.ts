import { createSlice, PayloadAction } from "@reduxjs/toolkit";

import { CareerType } from "src/shared/config";

import { initialState } from "../config/constants";

import { getCareers } from "./careersSlice.thunks";

const careersSlice = createSlice({
  name: "careers",
  initialState,
  reducers: {
    changeNewCareer: (state, action: PayloadAction<Partial<CareerType>>) => {
      state.newCareer = { ...state.newCareer, ...action.payload };
    },
    addCareer: (state) => {
      state.careers = [...state.careers, state.newCareer];
    },
  },
  extraReducers: (builder) => {
    builder.addCase(getCareers.rejected, (state, action) => {
      state.isLoading = false;
      state.error = action.error.message;
    });
    builder.addCase(getCareers.pending, (state) => {
      state.error = "";
      state.isLoading = true;
    });
    builder.addCase(
      getCareers.fulfilled,
      (state, action: PayloadAction<CareerType[]>) => {
        state.careers = action.payload;
        state.error = "";
        state.isLoading = false;
      },
    );
  },
});

export const { actions } = careersSlice;

export default careersSlice.reducer;
