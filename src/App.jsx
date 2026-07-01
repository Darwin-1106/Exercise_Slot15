import "./App.css";
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
//GET: Read data
//POST: Create new
//PUT: Update data
//DELETE: xóa data

function App() {
  const navigate = useNavigate();
  const API_URL = "http://localhost:9999/posts";
  //khai bao state
  const [posts, setPosts] = useState([]);
  const [title, setTitle] = useState("");
  const [author, setAuthor] = useState("");
  const [editingPost, seteditingPost] = useState(null);
  //GET
  useEffect(() => {
    axios.get(API_URL).then((res) => setPosts(res.data)).catch(console.log);
  }, []);

  //POST
  const handleAddPost = async (e) => {
    e.preventDefault(); //ngăn trang web bị reload lại trang khi submit form
    if (!title || !author) return alert("Vui lòng điền đầy đủ thông tin");
    try {
      const newPost = { title, author }; //id tự sinh ra bởi json-server
      const response = await axios.post(API_URL, newPost); //gửi lệnh POST kèm theo dữ liệu mới
      //cập nhật lại state để hiển thị
      setPosts([...posts, response.data]); //giữ lại các bài post cũ và thêm bài post mới
      setTitle("");
      setAuthor("");
    } catch (error) {
      console.log("Lỗi khi thêm bài viết", error);
    }
  };

  //PUT
  const handleUpdatePost = async (e) => {
    e.preventDefault();
    if (!editingPost) return;
    try {
      const updateData = { ...editingPost, title, author };
      const response = await axios.put(
        `${API_URL}/${editingPost.id}`,
        updateData,
      );
      setPosts(posts.map((p) => (p.id === editingPost.id ? response.data : p)));
      seteditingPost(null);
      setTitle("");
      setAuthor("");
    } catch (error) {
      console.log("Lỗi khi cập nhật bài viết", error);
    }
  };

  //DELETE
  const handleDeletePost = async (id) => {
    if (!window.confirm("Bạn có chắc muốn xóa bài viết này không?")) return;
    try {
      await axios.delete(`${API_URL}/${id}`);
      setPosts(posts.filter((p) => p.id !== id));
    } catch (error) {
      console.log("Lỗi khi xóa bài viết", error);
    }
  };
  return (
    <div className="App">
      <h1>Quản lý bài viết</h1>

      {/* Form thêm mới hoặc cập nhật */}
      <form onSubmit={editingPost ? handleUpdatePost : handleAddPost}>
        <input
          placeholder="Tiêu đề bài viết"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />{" "}
        <br></br>
        <input
          placeholder="Tên tác giả"
          value={author}
          onChange={(e) => setAuthor(e.target.value)}
        />
        <br></br>
        <button type="submit">{editingPost ? "Cập nhật" : "Thêm mới"}</button>
        {editingPost && (
          <button type="button" onClick={() => { seteditingPost(null); setTitle(""); setAuthor(""); }}>
            Hủy
          </button>
        )}
      </form>

      <h3>Danh sách bài viết hiện có</h3>
      {posts.length === 0 ? (
        <p>Chưa có bài viết nào</p>
      ) : (
        <ul>
          {posts.map((post) => (
            <li key={post.id}>
              <div>
                <span>
                  <strong>{post.title}</strong>
                  {" - "}
                  <small>Tác giả: {post.author}</small>
                </span>
                <div className="btn-group">
                  <button
                    type="button"
                    className="btn-detail"
                    onClick={() => navigate(`/posts/${post.id}`)}
                  >
                    Detail
                  </button>
                  <button
                    type="button"
                    className="btn-edit"
                    onClick={() => { seteditingPost(post); setTitle(post.title); setAuthor(post.author); }}
                  >
                    Sửa
                  </button>
                  <button
                    type="button"
                    className="btn-delete"
                    onClick={() => handleDeletePost(post.id)}
                  >
                    Xóa
                  </button>
                </div>
              </div>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

export default App;
