import { useEffect, useState } from "react";
import API from "../services/api";
import BlogCard from "../components/BlogCard";

function Home() {
  const [blogs, setBlogs] = useState([]);

  useEffect(() => {
    API.get("/blogs").then((res) => setBlogs(res.data));
  }, []);

  return (
    <div style={{ padding: "20px" }}>
      <h1>All Blogs</h1>

      {blogs.map((b) => (
        <BlogCard key={b._id} blog={b} />
      ))}
    </div>
  );
}

export default Home;