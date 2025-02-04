import { createSlice } from "@reduxjs/toolkit";

import { initialState } from "../config/constants";

const socketSlice = createSlice({
  name: "socket",
  initialState,
  reducers: {},
});

export default socketSlice.reducer;
