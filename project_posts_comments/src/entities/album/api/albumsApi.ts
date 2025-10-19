import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";

export interface Album {
  userId: number;
  id: number;
  title: string;
}

export interface Photo {
  albumId: number;
  id: number;
  title: string;
  url: string;
  thumbnailUrl: string;
}

export const albumsApi = createApi({
  reducerPath: "albumsApi",
  baseQuery: fetchBaseQuery({
    baseUrl: "https://jsonplaceholder.typicode.com/",
  }),
  tagTypes: ["Album", "Photo"],
  endpoints: (builder) => ({
    getAlbumsByUserId: builder.query<Album[], number>({
      query: (userId) => `albums?userId=${userId}`,
      providesTags: (result, error, userId) =>
        result
          ? [
              ...result.map(({ id }) => ({ type: "Album" as const, id })),
              { type: "Album", id: `USER-${userId}` },
            ]
          : [{ type: "Album", id: `USER-${userId}` }],
    }),

    getPhotosByAlbumId: builder.query<Photo[], number>({
      query: (albumId) => `photos?albumId=${albumId}`,
      providesTags: (result, error, albumId) =>
        result
          ? [
              ...result.map(({ id }) => ({ type: "Photo" as const, id })),
              { type: "Photo", id: `ALBUM-${albumId}` },
            ]
          : [{ type: "Photo", id: `ALBUM-${albumId}` }],
    }),
  }),
});

export const { useGetAlbumsByUserIdQuery, useGetPhotosByAlbumIdQuery } =
  albumsApi;
