import { createSlice } from "@reduxjs/toolkit";

import type { Comment } from "../../api/comments/Comments.types";
import { fetchComments } from "../../Store/thunks/comments.thunk";

interface CommentsState {
  comments: Comment[];
  loading: boolean;
  error: string | null;
}

const initialState: CommentsState = {
  comments: [],
  loading: false,
  error: null,
};

const commentsSlice = createSlice({
  name: "comments",
  initialState,

  reducers: {},

  extraReducers: (builder) => {
    builder
      .addCase(fetchComments.pending, (state) => {
        state.loading = true;
        state.error = null;
      })

      .addCase(fetchComments.fulfilled, (state, action) => {
        state.loading = false;
        state.comments = action.payload;
      })

      .addCase(fetchComments.rejected, (state, action) => {
        state.loading = false;
        state.error =
          action.payload ?? "Something went wrong";
      });
  },
});

export default commentsSlice.reducer;