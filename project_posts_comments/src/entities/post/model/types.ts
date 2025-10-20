export type Post = {
  userId: number;
  id: number;
  title: string;
  body: string;
};

export interface PostState {
  status: "idle" | "loading" | "succeeded" | "failed";
  error: string | null;
}

export type PostCardProps = {
  userId: number;
  id: number;
  title: string;
  body: string;
};
