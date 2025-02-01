import { createAsyncThunk } from "@reduxjs/toolkit";

import { handleFetch } from "src/api";
import { CareerType } from "src/shared/config";
import { endPoints } from "src/shared/model";

export const getCareers = createAsyncThunk<CareerType[]>(
  "careers/getCareers",
  async () => {
    const response = await handleFetch<undefined, { success: CareerType[] }>(
      endPoints.getCareers,
      "GET",
    );

    return response.success;
  },
);
