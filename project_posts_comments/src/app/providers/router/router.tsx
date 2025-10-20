import { createBrowserRouter, RouterProvider } from "react-router-dom";
import Posts from "../../../pages/Posts";
import PostDetails from "../../../pages/PostDetails";
import UserAlbums from "../../../pages/UserAlbums";
import AlbumPhotos from "../../../pages/AlbumPhotos";
import UserTodos from "../../../pages/UserTodos";
import UserPosts from "../../../pages/UserPosts";
import MainLayout from "../../../shared/layouts/MainLayout";

const router = createBrowserRouter([
  {
    path: "/",
    element: <MainLayout />,
    children: [
      { index: true, element: <Posts /> }, //done
      { path: "posts", element: <Posts /> }, //done
      { path: "posts/:id", element: <PostDetails /> }, //done
      { path: "users/:id/albums", element: <UserAlbums /> }, //done
      { path: "albums/:id/photos", element: <AlbumPhotos /> }, //done
      { path: "users/:id/todos", element: <UserTodos /> }, //done
      { path: "users/:id/posts", element: <UserPosts /> }, //done
    ],
  },
]);

export function AppRouter() {
  return <RouterProvider router={router} />;
}
