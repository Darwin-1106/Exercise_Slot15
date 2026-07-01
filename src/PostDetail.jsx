import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import axios from "axios";

function PostDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [post, setPost] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    axios
      .get(`http://localhost:9999/posts/${id}`)
      .then((res) => {
        setPost(res.data);
        setLoading(false);
      })
      .catch((err) => {
        setError("Không tìm thấy bài viết!");
        setLoading(false);
      });
  }, [id]);

  if (loading) return <p style={{ padding: "20px" }}>Đang tải...</p>;
  if (error) return <p style={{ padding: "20px", color: "red" }}>{error}</p>;

  return (
    <div className="App">
      <button
        type="button"
        className="btn-back"
        onClick={() => navigate("/posts")}
      >
        ← Quay lại
      </button>

      <div className="detail-card">
        <h2>🔍 Chi tiết bài viết</h2>
        <hr />
        <p>
          <strong>Mã bài viết (ID):</strong> {post.id}
        </p>
        <p>
          <strong>Tiêu đề:</strong> {post.title}
        </p>
        <p>
          <strong>Tác giả:</strong> {post.author}
        </p>
      </div>
    </div>
  );
}

export default PostDetail;
