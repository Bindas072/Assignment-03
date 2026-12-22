import { createAsyncThunk } from "@reduxjs/toolkit";

import { getComments } from "../../api/comments/comments.api";
import type { Comment } from "../../api/comments/Comments.types";

export const fetchComments = createAsyncThunk<
  Comment[],
  void,
  { rejectValue: string }
>(
  "comments/fetchComments",

  async (_, { rejectWithValue }) => {
    try {
      return await getComments();
    } catch (error) {
      return rejectWithValue("Failed to fetch comments");
    }
  }
);