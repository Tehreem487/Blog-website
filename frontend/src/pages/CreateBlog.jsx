import { useState, useContext, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import API from "../services/api";
import { AuthContext } from "../context/AuthContext";

function CreateBlog() {
  const { user } = useContext(AuthContext);
  const navigate = useNavigate();

  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");

  // ✅ AUTO REDIRECT if not logged in (better UX)
  useEffect(() => {
    if (!user) {
      alert("Please login first to create a blog ❗");
      navigate("/login");
    }
  }, [user, navigate]);

  const handleCreate = async (e) => {
    e.preventDefault();

    // ✅ double safety check
    if (!user) {
      alert("Login required ❗");
      navigate("/login");
      return;
    }

    if (!title || !content) {
      alert("Please fill all fields");
      return;
    }

    try {
      await API.post("/blogs", {
        title,
        content,
        author: user?.name || "Anonymous",
      });

      alert("Blog created successfully ✅");

      setTitle("");
      setContent("");

      navigate("/"); // go back to home

    } catch (err) {
      console.log(err.response?.data);
      alert(err.response?.data?.message || "Error creating blog ❌");
    }
  };

  return (
    <form onSubmit={handleCreate}>
      <h2>Create Blog</h2>

      <input
        placeholder="Title"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
      />

      <textarea
        placeholder="Content"
        value={content}
        onChange={(e) => setContent(e.target.value)}
      />

      <button type="submit">Create</button>
    </form>
  );
}

export default CreateBlog;