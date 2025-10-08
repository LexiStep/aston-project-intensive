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
      { index: true, element: <Posts /> },
      { path: "posts", element: <Posts /> },
      { path: "posts/:id", element: <PostDetails /> },
      { path: "users/:id/albums", element: <UserAlbums /> },
      { path: "albums/:id/photos", element: <AlbumPhotos /> },
      { path: "users/:id/todos", element: <UserTodos /> },
      { path: "users/:id/posts", element: <UserPosts /> },
    ],
  },
]);

export function AppRouter() {
  return <RouterProvider router={router} />;
}
