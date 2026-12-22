import { useEffect, useMemo, useState } from "react";

import { useAppDispatch, useAppSelector } from "../../../Store/hooks";

import { fetchPosts } from "../../../Store/thunks/posts.thunk";
import { fetchUsers } from "../../../Store/thunks/users.thunk";
import { fetchComments } from "../../../Store/thunks/comments.thunk";

export const useBlogHome = () => {
  const dispatch = useAppDispatch();

  const {
    posts,
    loading: postsLoading,
    error: postsError,
  } = useAppSelector((state) => state.posts);

  const {
    users,
    loading: usersLoading,
    error: usersError,
  } = useAppSelector((state) => state.users);

  const {
    comments,
    loading: commentsLoading,
    error: commentsError,
  } = ((state) => state.comments);

  // Local states
  const [search, setSearch] = useState("");
  const [selectedAuthor, setSelectedAuthor] = useState("all");
  const [activeCategory, setActiveCategory] = useState("Latest");

  // Fetch data when the page mounts
  useEffect(() => {
    dispatch(fetchPosts());
    dispatch(fetchUsers());
    dispatch(fetchComments());
  }, [dispatch]);

  // Filter posts by search and author
  const filteredPosts = useMemo(() => {
    return posts.filter((post) => {
      const matchesSearch =
        post.title.toLowerCase().includes(search.toLowerCase()) ||
        post.body.toLowerCase().includes(search.toLowerCase());

      const matchesAuthor =
        selectedAuthor === "all" ||
        post.userId.toString() === selectedAuthor;

      return matchesSearch && matchesAuthor;
    });
  }, [posts, search, selectedAuthor]);

  return {
    posts,
    users,
    comments,

    postsLoading,
    usersLoading,
    commentsLoading,

    postsError,
    usersError,
    commentsError,

    search,
    setSearch,

    selectedAuthor,
    setSelectedAuthor,

    activeCategory,
    setActiveCategory,

    filteredPosts,
  };
};