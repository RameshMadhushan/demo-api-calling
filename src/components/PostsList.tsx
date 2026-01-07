import React from "react";
import { usePosts } from "../hooks/usePosts";

export const PostList: React.FC = () => {
  const { data: posts, isLoading, isError, error } = usePosts();

  if (isLoading) return <p>Loading posts...</p>;
  if (isError) return <p>Error: {error.message}</p>;

  return (
    <div style={{ maxWidth: 700, margin: "0 auto", padding: "1rem" }}>
      {posts?.map((post) => (
        <div
          key={post.id}
          style={{
            marginBottom: "1.5rem",
            padding: "1rem",
            border: "1px solid #ddd",
            borderRadius: "8px",
            boxShadow: "0 1px 3px rgba(0,0,0,0.1)",
          }}
        >
          <h3 style={{ marginBottom: "0.5rem" }}>{post.title}</h3>
          <p>{post.body}</p>
        </div>
      ))}
    </div>
  );
};
