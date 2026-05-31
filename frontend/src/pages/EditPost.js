import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import API from "../services/api";

function EditPost() {
  const { id } = useParams();

  const navigate = useNavigate();

  const [form, setForm] = useState({
    title: "",
    content: "",
  });

  useEffect(() => {
    fetchPost();
  }, []);

  const fetchPost = async () => {
    try {
      const res = await API.get("/posts");

      const foundPost = res.data.find((p) => p._id === id);

      setForm({
        title: foundPost.title,
        content: foundPost.content,
      });
    } catch (error) {
      console.log(error);
    }
  };

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      await API.put(`/posts/${id}`, form);

      alert("Post updated");

      navigate("/");
    } catch (error) {
      console.log(error);

      alert("Update failed");
    }
  };

  return (
    <div style={{ padding: "40px" }}>
      <h1>Edit Post</h1>

      <form onSubmit={handleSubmit}>
        <input
          type="text"
          name="title"
          value={form.title}
          onChange={handleChange}
        />

        <br />
        <br />

        <textarea
          name="content"
          rows="10"
          cols="50"
          value={form.content}
          onChange={handleChange}
        />

        <br />
        <br />

        <button type="submit">Update Post</button>
      </form>
    </div>
  );
}

export default EditPost;
