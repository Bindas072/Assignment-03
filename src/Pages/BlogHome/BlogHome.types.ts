
import type { Post } from "../../api/posts/posts.types";
import type { User } from "../../api/users/users.types";
import type { Comment } from "../../api/comments/Comments.types";

export type BlogCategory =
  | "Latest"
  | "Popular"
  | "Announcements"
  | "Tutorials"
  | "API Design"
  | "Engineering";

export interface BlogPostItem {
  post: Post;
  author: User | undefined;
  commentsCount: number;
  category: BlogCategory;
}

export interface BlogHeroProps {
  post: BlogPostItem | undefined;
}

export interface FeaturedPostProps {
  post: BlogPostItem;
}

export interface BlogFilterProps {
  activeCategory: BlogCategory;
  onCategoryChange: (category: BlogCategory) => void;
  searchQuery: string;
  onSearchChange: (value: string) => void;
}

export interface BlogListProps {
  posts: BlogPostItem[];
  loading: boolean;
  error: string | null;
}

export interface BlogHomeData {
  posts: Post[];
  users: User[];
  comments: Comment[];
}
