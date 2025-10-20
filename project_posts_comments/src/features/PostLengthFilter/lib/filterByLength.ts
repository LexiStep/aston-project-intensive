import type { PostCardProps } from "../../../entities/post/ui/PostCard";

export type LengthFilterType = "all" | "short" | "long";

export function filterByLength(
  posts: PostCardProps[],
  filter: LengthFilterType
): PostCardProps[] {
  switch (filter) {
    case "short":
      return posts.filter((post) => post.title.length <= 20);
    case "long":
      return posts.filter((post) => post.title.length > 20);
    case "all":
    default:
      return posts;
  }
}
