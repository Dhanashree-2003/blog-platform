import { Link } from "react-router-dom";
import API from "../services/api";

function PostCard({ post }) {
  const deletePost = async () => {
    try {
      await API.delete(`/posts/${post._id}`);

      alert("Post deleted");

      window.location.reload();
    } catch (error) {
      console.log(error);

      alert("Delete failed");
    }
  };

  return (
    <div
      style={{
        border: "1px solid gray",
        padding: "20px",
        marginTop: "20px",
      }}
    >
      <h2>{post.title}</h2>

      <p>{post.content}</p>

      <p>Author: {post.author?.username}</p>

      <div
        style={{
          display: "flex",
          gap: "10px",
          marginTop: "10px",
        }}
      >
        <Link to={`/posts/${post._id}`}>
          <button>Read More</button>
        </Link>

        <Link to={`/edit/${post._id}`}>
          <button>Edit</button>
        </Link>

        <button onClick={deletePost}>Delete</button>
      </div>
    </div>
  );
}

export default PostCard;
