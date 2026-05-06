import { useState } from "react";
import API from "../services/api";

function AdminDashboard() {
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");

  const createBlog = async () => {
    if (!title || !content) {
      alert("Please fill all fields");
      return;
    }

    try {
      await API.post("/blogs", { title, content });
      alert("Blog Created");

      setTitle("");
      setContent("");
    } catch (err) {
      console.log(err);
      alert("Error creating blog");
    }
  };

  return (
    <div style={{ padding: "20px" }}>
      <h1>Admin Panel</h1>

      <input
        placeholder="title"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
      />

      <textarea
        placeholder="content"
        value={content}
        onChange={(e) => setContent(e.target.value)}
      />

      {/* ✅ FIXED BUTTON */}
      <button onClick={createBlog}>Create Blog</button>
    </div>
  );
}

export default AdminDashboard;