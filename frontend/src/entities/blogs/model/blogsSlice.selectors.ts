import { equals } from "ramda";

import { RootState } from "src/app/model/store";
import { CareerType } from "src/shared/config";

export const selectBlogs = (state: RootState) => {
  return state.blogs.blogs;
};

export const selectNewBlog = (state: RootState) => {
  return state.blogs.newBlog;
};

export const selectBlogByID = (state: RootState, id: CareerType["id"]) => {
  return state.blogs.blogs.find((blog) => equals(blog.id, id));
};
