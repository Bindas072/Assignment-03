import { createAsyncThunk } from "@reduxjs/toolkit";

import { getPosts } from "../../api/posts/posts.api";
import type { Post } from "../../api/posts/posts.types";

export const fetchPosts = createAsyncThunk<
  Post[],
  void,
  { rejectValue: string }
>(
  "posts/fetchPosts",

  async (_, { rejectWithValue }) => {
    try {
      const data = await getPosts();

      return data;
    } catch (error) {
      return rejectWithValue("Failed to fetch posts");
    }
  }
);