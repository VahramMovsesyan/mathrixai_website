import { createAsyncThunk } from "@reduxjs/toolkit";

import { handleFetch } from "src/api";
import { BlogType } from "src/shared/config";
import { endPoints } from "src/shared/model";
import { RootState } from "src/app/model/store";

export const getBlogs = createAsyncThunk<BlogType[]>(
  "blogs/getBlogs",
  async () => {
    const response = await handleFetch<undefined, { success: BlogType[] }>(
      endPoints.blogs,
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

    const formData = new FormData();
    formData.append("title", newBlog.title);
    formData.append("date", newBlog.date);
    formData.append("description", newBlog.description);
    if (newBlog.image) formData.append("image", newBlog.image);

    const response = await handleFetch<FormData, { success: BlogType[] }>(
      endPoints.blogs,
      "POST",
      formData,
    );

    return response.success;
  },
);
