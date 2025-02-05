import { createAsyncThunk } from "@reduxjs/toolkit";

import { handleFetch } from "src/api";
import { BlogType } from "src/shared/config";
import { endPoints } from "src/shared/model";
import { RootState } from "src/app/model/store";

export const getBlogs = createAsyncThunk<BlogType[]>(
  "blogs/getBlogs",
  async () => {
    const response = await handleFetch<undefined, { success: BlogType[] }>(
      endPoints.careers,
      "GET",
    );

    return response.success;
  },
);

export const createBlog = createAsyncThunk<BlogType[]>(
  "blogs/createBlog",
  async (_, { getState }) => {
    const state = getState() as RootState;
    const newBlog = state.blogs.newBlog;

    const response = await handleFetch<BlogType, { success: BlogType[] }>(
      endPoints.careers,
      "POST",
      { ...newBlog },
    );

    return response.success;
  },
);
