import {
  createSlice,
  createAsyncThunk,
  createEntityAdapter,
} from "@reduxjs/toolkit";
import type { RootState } from "../../../../app/providers/store/store";
import type { Post } from "../../api/postsApi";

// export interface Post {
//   userId: number;
//   id: number;
//   title: string;
//   body: string;
// }

const postAdapter = createEntityAdapter<Post, number>({
  selectId: (post: Post) => post.id,
});

interface PostState {
  status: "idle" | "loading" | "succeeded" | "failed";
  error: string | null;
}

const initialState = postAdapter.getInitialState<PostState>({
  status: "idle",
  error: null,
});

export const fetchPostById = createAsyncThunk<Post, number>(
  "post/fetchPostById",
  async (postId) => {
    const response = await fetch(
      `https://jsonplaceholder.typicode.com/posts/${postId}`
    );
    if (!response.ok) throw new Error("Ошибка загрузки постов");
    return (await response.json()) as Post;
  }
);

const postSlice = createSlice({
  name: "post",
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchPostById.pending, (state) => {
        state.status = "loading";
        state.error = null;
      })
      .addCase(fetchPostById.fulfilled, (state, action) => {
        state.status = "succeeded";
        postAdapter.setOne(state, action.payload);
      })
      .addCase(fetchPostById.rejected, (state, action) => {
        state.status = "failed";
        state.error = action.error.message ?? "Ошибка загрузки поста";
      });
  },
});

export const postSelectors = postAdapter.getSelectors<RootState>(
  (state) => state.post
);

export default postSlice.reducer;
