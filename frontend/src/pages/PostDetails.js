import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import API from "../services/api";

function PostDetails() {
  const { id } = useParams();

  const [post, setPost] = useState(null);

  useEffect(() => {
    fetchPost();
  }, []);

  const fetchPost = async () => {
    try {
      const res = await API.get("/posts");

      const foundPost = res.data.find((p) => p._id === id);

      setPost(foundPost);
    } catch (error) {
      console.log(error);
    }
  };

  if (!post) {
    return <h1>Loading...</h1>;
  }

  return (
    <div style={{ padding: "40px" }}>
      <h1>{post.title}</h1>

      <p>{post.content}</p>
    </div>
  );
}

export default PostDetails;
