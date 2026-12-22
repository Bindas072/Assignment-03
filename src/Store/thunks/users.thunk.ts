import { createAsyncThunk } from "@reduxjs/toolkit";

import { getUsers } from "../../api/users/users.api";
import type { User } from "../../api/users/users.types";

export const fetchUsers = createAsyncThunk<
  User[],
  void,
  { rejectValue: string }
>(
  "users/fetchUsers",

  async (_, { rejectWithValue }) => {
    try {
      return await getUsers();
    } catch (error) {
      return rejectWithValue("Failed to fetch users");
    }
  }
);