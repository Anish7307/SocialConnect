import { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import axios from "axios";
import Posttime from '../components/posttime';
import styles from '../App.module.css';
import Navbar from '../components/navbar';
import Comments from '../components/comments'
function Profile({ currentUser }) {
  const { username } = useParams();
  const [post, setPost] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  
  const [newPostContent, setNewPostContent] = useState("");
  const [editingPostId, setEditingPostId] = useState(null);
  const [editContent, setEditContent] = useState("");
   
  const [activeCommentPostId, setActiveCommentPostId] = useState(null);

  const navigate = useNavigate();

  // === 1. LINK PARSER ===
  const renderTextWithLinks = (text) => {
    if (!text) return "";
    const urlRegex = /(https?:\/\/[^\s]+)/g;
    const parts = text.split(urlRegex);
    
    return parts.map((part, i) => {
      if (part.match(urlRegex)) {
        return (
          <a key={i} href={part} target="_blank" rel="noopener noreferrer" className={styles.postLink}>
            {part}
          </a>
        );
      }
      return part;
    });
  };

  const getProfilePosts = async () => {
    try {
      setLoading(true);
      setError("");
      const token = localStorage.getItem('token'); 
      
      const res = await axios.get(`https://socialconnect-qd0u.onrender.com/search/${username}/profile`, {
        headers: token ? { Authorization: `Bearer ${token}` } : {}
      });
      
      if (Array.isArray(res.data)) {
        setPost(res.data);
      } else {
        setPost([]);
      }
    } catch (err) {
      setError(err.response?.data?.message || err.response?.data || "Failed to load posts.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    getProfilePosts();
  }, [username]);

  // --- ACTIONS --- //
  const handleCreatePost = async (e) => {
    e.preventDefault();
    const token = localStorage.getItem('token');
    if (!token) return alert("You must be logged in to post.");

    try {
      await axios.post("https://socialconnect-qd0u.onrender.com/post", { content: newPostContent }, {
        headers: { Authorization: `Bearer ${token}` }
      });
      setNewPostContent(""); 
      getProfilePosts(); 
    } catch (err) {
      alert("Failed to create post");
    }
  };

  const handleDelete = async (postId) => {
    const token = localStorage.getItem('token');
    if (window.confirm("Are you sure you want to delete this post?")) {
      try {
        await axios.delete(`https://socialconnect-qd0u.onrender.com/post/${postId}`, {
          headers: { Authorization: `Bearer ${token}` }
        });
        getProfilePosts();
      } catch (err) {
        alert("Failed to delete post");
      }
    }
  };

  const handleUpdatePost = async (postId) => {
    const token = localStorage.getItem('token');
    try {
      await axios.put(`https://socialconnect-qd0u.onrender.com/post/${postId}`, { content: editContent }, {
        headers: { Authorization: `Bearer ${token}` }
      });
      setEditingPostId(null);
      getProfilePosts();
    } catch (err) {
      alert("Failed to update post");
    }
  };

  const handleLike = async (postId) => {
    const token = localStorage.getItem('token');
    if (!token) return alert("You must be logged in to like a post.");
    try {
      await axios.post(`https://socialconnect-qd0u.onrender.com/post/${postId}/like`, {}, { headers: { Authorization: `Bearer ${token}` }});
      getProfilePosts(); 
    } catch (err) {}
  };

  const handleDislike = async (postId) => {
    const token = localStorage.getItem('token');
    if (!token) return alert("You must be logged in to dislike a post.");
    try {
      await axios.post(`https://socialconnect-qd0u.onrender.com/post/${postId}/dislike`, {}, { headers: { Authorization: `Bearer ${token}` }});
      getProfilePosts(); 
    } catch (err) {}
  };

  const handleShare = (postUsername) => {
    const profileUrl = `${window.location.origin}/profile/${postUsername}`;
    navigator.clipboard.writeText(profileUrl);
    alert("Profile link copied to clipboard!");
  };

  return (
    <>
      <Navbar currentUser={currentUser} />
      <div className={styles.feed}>
        
        {/* === 2. CLEAN CSS PROFILE HEADER === */}
        <div className={styles.profileHeaderCard}>
          <div className={styles.profileAvatar}>
            {username.charAt(0).toUpperCase()}
          </div>
          <div className={styles.profileInfo}>
            <h2>{username}</h2>
            <span>@{username.toLowerCase()}</span>
          </div>
        </div>

        {/* === 3. PREMIUM CREATE POST BOX === */}
        {currentUser && currentUser.username === username && (
          <form className={styles.createPostContainer} onSubmit={handleCreatePost}>
            <div className={styles.postInputWrapper}>
              <div className={styles.avatarSmall}>
                {currentUser.username.charAt(0).toUpperCase()}
              </div>
              <textarea 
                className={styles.postInput} 
                placeholder={`What's on your mind, ${username}?`} 
                value={newPostContent}
                onChange={(e) => setNewPostContent(e.target.value)}
                required
                rows="2"
              />
            </div>
            <div className={styles.postBoxFooter}>
              <button type="submit" className={styles.postButton}>Publish</button>
            </div>
          </form>
        )}

        {loading && <p style={{color: '#333'}}>Loading posts...</p>}
        {error && <p style={{ color: '#ff4b2b' }}>Error: {error}</p>}
        
        {!loading && !error && (
          <div style={{ width: '100%' }}>
            {post.length === 0 ? <p style={{color: '#888', textAlign: 'center', marginTop: '20px'}}>No posts yet.</p> : null}
            
            {post.map((p) => {
              const isOwner = currentUser?.username === username;
              // Safe date fallback
              const postDate = p.createdAt || p.updatedAt;

              return (
                <div key={p._id} className={styles.card}>
                  <div className={styles.caption}>
                    <div className={styles.username}>{username}</div>
                    
                    {editingPostId === p._id ? (
                      <div>
                        <textarea 
                          className={styles.postInput} 
                          value={editContent} 
                          onChange={(e) => setEditContent(e.target.value)} 
                          rows="3"
                        />
                        <div style={{ display: 'flex', gap: '10px', marginTop: '10px' }}>
                          <button className={styles.postButton} onClick={() => handleUpdatePost(p._id)}>Save</button>
                          <button className={styles.postButton} style={{ background: 'transparent', color: '#ff4b2b', border: '1px solid #ff4b2b', boxShadow: 'none' }} onClick={() => setEditingPostId(null)}>Cancel</button>
                        </div>
                      </div>
                    ) : (
                      // === 4. APPLIED LINK PARSER ===
                      <div className={styles.content}>
                        {renderTextWithLinks(p.content)}
                      </div>
                    )}
                  </div>

                  <div className={styles.actions}>
                    <button onClick={() => handleLike(p._id)}>❤️ {p.likes?.length || 0}</button>
                    <button onClick={() => handleDislike(p._id)}>😒 {p.dislikes?.length || 0}</button>
                   <button onClick={() => setActiveCommentPostId(activeCommentPostId === p._id ? null : p._id)}>
  💬 {p.commentsCount || 'Comment'}
</button>{activeCommentPostId === p._id && (
  <Comments postId={p._id} currentUser={currentUser} />
)}
                    {isOwner && (
                      <>
                        <button onClick={() => { setEditingPostId(p._id); setEditContent(p.content); }}>✏️ Edit</button>
                        <button onClick={() => handleDelete(p._id)} style={{ color: '#ff4b2b' }}>🗑️ Delete</button>
                      </>
                    )}
                    
                    {/* === 5. SAFE POST TIME === */}
                    <Posttime time={postDate}>{postDate}</Posttime>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </>
  );
}

export default Profile;