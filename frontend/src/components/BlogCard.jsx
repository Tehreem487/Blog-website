import { Link } from "react-router-dom";

function BlogCard({ blog }) {
  return (
    <div style={styles.card}>
      <h3>{blog.title}</h3>
      <p>{blog.content.slice(0, 100)}...</p>

      <Link to={`/blog/${blog._id}`}>Read More</Link>
    </div>
  );
}

const styles = {
  card: {
    padding: "15px",
    margin: "10px",
    background: "#fff",
    borderRadius: "10px",
    boxShadow: "0 0 10px rgba(0,0,0,0.1)",
  },
};

export default BlogCard;