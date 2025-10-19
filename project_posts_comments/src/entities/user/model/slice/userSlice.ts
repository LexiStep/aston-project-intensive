import {
  createSlice,
  createAsyncThunk,
  createEntityAdapter,
} from "@reduxjs/toolkit";
import type { RootState } from "../../../../app/providers/store/store";
import type { Album } from "../../../album/api/albumsApi";
import type { Todo } from "../../../todo/api/todosApi";
import type { Post } from "../../../post/api/postsApi";

const albumsAdapter = createEntityAdapter<Album>();
const todosAdapter = createEntityAdapter<Todo>();
const postsAdapter = createEntityAdapter<Post>();

interface UserState {
  albums: ReturnType<typeof albumsAdapter.getInitialState>;
  todos: ReturnType<typeof todosAdapter.getInitialState>;
  posts: ReturnType<typeof postsAdapter.getInitialState>;
  status: "idle" | "loading" | "succeeded" | "failed";
  error: string | null;
}

const initialState: UserState = {
  albums: albumsAdapter.getInitialState(),
  todos: todosAdapter.getInitialState(),
  posts: postsAdapter.getInitialState(),
  status: "idle",
  error: null,
};

export const fetchUserAlbums = createAsyncThunk<Album[], number>(
  "user/fetchAlbums",
  async (userId) => {
    const response = await fetch(
      `https://jsonplaceholder.typicode.com/albums?userId=${userId}`
    );
    if (!response.ok) throw new Error("Ошибка загрузки альбомов");
    return (await response.json()) as Album[];
  }
);

export const fetchUserTodos = createAsyncThunk<Todo[], number>(
  "user/fetchTodos",
  async (userId) => {
    const response = await fetch(
      `https://jsonplaceholder.typicode.com/todos?userId=${userId}`
    );
    if (!response.ok) throw new Error("Ошибка загрузки задач");
    return (await response.json()) as Todo[];
  }
);

export const fetchUserPosts = createAsyncThunk<Post[], number>(
  "user/fetchPosts",
  async (userId) => {
    const response = await fetch(
      `https://jsonplaceholder.typicode.com/posts?userId=${userId}`
    );
    if (!response.ok) throw new Error("Ошибка загрузки постов");
    return (await response.json()) as Post[];
  }
);

const userSlice = createSlice({
  name: "user",
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      //Albums
      .addCase(fetchUserAlbums.pending, (state) => {
        state.status = "loading";
        state.error = null;
      })
      .addCase(fetchUserAlbums.fulfilled, (state, action) => {
        state.status = "succeeded";
        albumsAdapter.setAll(state.albums, action.payload);
      })
      .addCase(fetchUserAlbums.rejected, (state, action) => {
        state.status = "failed";
        state.error = action.error.message ?? null;
      })

      // Todos
      .addCase(fetchUserTodos.pending, (state) => {
        state.status = "loading";
        state.error = null;
      })
      .addCase(fetchUserTodos.fulfilled, (state, action) => {
        state.status = "succeeded";
        todosAdapter.setAll(state.todos, action.payload);
      })
      .addCase(fetchUserTodos.rejected, (state, action) => {
        state.status = "failed";
        state.error = action.error.message ?? null;
      })

      // Posts
      .addCase(fetchUserPosts.pending, (state) => {
        state.status = "loading";
        state.error = null;
      })
      .addCase(fetchUserPosts.fulfilled, (state, action) => {
        state.status = "succeeded";
        postsAdapter.setAll(state.posts, action.payload);
      })
      .addCase(fetchUserPosts.rejected, (state, action) => {
        state.status = "failed";
        state.error = action.error.message ?? null;
      });
  },
});

export const albumsSelectors = albumsAdapter.getSelectors<RootState>(
  (state) => state.user.albums
);
export const todosSelectors = todosAdapter.getSelectors<RootState>(
  (state) => state.user.todos
);
export const postsSelectors = postsAdapter.getSelectors<RootState>(
  (state) => state.user.posts
);

export default userSlice.reducer;

// import {
//   createSlice,
//   createAsyncThunk,
//   createEntityAdapter,
// } from "@reduxjs/toolkit";

// interface User {
//   id: number;
//   name: string;
//   username: string;
//   email: string;
// }

// interface UserState {
//   status: "idle" | "loading" | "succeeded" | "failed";
//   error: string | null;
// }

// const usersAdapter = createEntityAdapter<User, number>({
//   selectId: (user: User) => user.id,
// });

// const initialState: UserState = usersAdapter.getInitialState<UserState>({
//   status: "idle",
//   error: null,
// });

// export const fetchUsers = createAsyncThunk<User[]>(
//   "users/fetchUsers",
//   async () => {
//     const response = await fetch("https://jsonplaceholder.typicode.com/users");
//     if (!response.ok) throw new Error("Failed to fetch users");
//     return (await response.json()) as User[];
//   }
// );

// const userSlice = createSlice({
//   name: "users",
//   initialState,
//   reducers: {},
//   extraReducers: (builder) => {
//     builder
//       .addCase(fetchUsers.pending, (state) => {
//         state.status = "loading";
//         state.error = null;
//       })
//       .addCase(fetchUsers.fulfilled, (state, action) => {
//         state.status = "succeeded";
//         usersAdapter.setAll(state, action.payload);
//       })
//       .addCase(fetchUsers.rejected, (state, action) => {
//         state.status = "failed";
//         state.error = action.error.message ?? "Something went wrong";
//       });
//   },
// });

// export default userSlice.reducer;
// export const { selectAll: selectAllUsers } = usersAdapter.getSelectors(
//   (state: any) => state.users
// );
