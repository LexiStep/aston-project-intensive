function PostCard({ post }) {
  return (
    <div key={post.id} className="post-card">
      <h2>{post.title}</h2>
      <p>
        <b>Автор:</b> {post.author}
      </p>
      <p>
        <b>Дата:</b> {post.date}
      </p>
      <p>{post.content}</p>
    </div>
  );
}

export default PostCard;
