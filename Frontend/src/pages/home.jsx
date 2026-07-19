import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from "axios";
import Posttime from '../components/posttime';
import styles from '../App.module.css';
import Navbar from '../components/navbar';
import Comments from '../components/comments'
function Posts({ showSearch, currentUser }) {
  const [post, setPost] = useState([]);
  const [activeCommentPostId, setActiveCommentPostId] = useState(null);
  // Search States
  const [searchQuery, setSearchQuery] = useState('');
  const [searchResults, setSearchResults] = useState([]);
  
  // Editing States
  const [editingPostId, setEditingPostId] = useState(null);
  const [editContent, setEditContent] = useState("");

  const navigate = useNavigate();


  const renderTextWithLinks = (text) => {
    if (!text) return "";
    // This regex now catches https://, http://, AND www.
    const urlRegex = /(https?:\/\/[^\s]+|www\.[^\s]+)/g;
    const parts = text.split(urlRegex);
    
    return parts.map((part, i) => {
      if (part.match(urlRegex)) {
        // If the user just typed "www.xyz.com", we must add "http://" so React doesn't think it's an internal page
        const href = part.startsWith('www.') ? `http://${part}` : part;
        return (
          <a key={i} href={href} target="_blank" rel="noopener noreferrer" className={styles.postLink}>
            {part}
          </a>
        );
      }
      return part;
    });
  };

  const getpost = async () => {
    try {
      const res = await axios.get("https://socialconnect-qd0u.onrender.com/");
      setPost(res.data);
    } catch (err) {
      console.error("Error fetching posts:", err);
    }
  };

  useEffect(() => {
    getpost(); 
  }, []);

  // --- SEARCH ACTION --- //
  const handleSearch = async (e) => {
    const query = e.target.value;
    setSearchQuery(query);
    
    if (query.length > 0) {
      try {
        const res = await axios.get(`https://socialconnect-qd0u.onrender.com/search/${query}`);
        if (res.data && res.data.username) {
          setSearchResults([res.data]); 
        } else {
          setSearchResults([]);
        }
      } catch (err) {
        setSearchResults([]);
      }
    } else {
      setSearchResults([]);
    }
  };

  const handleUserClick = (username) => {
    navigate(`/profile/${username}`);
  };

  // --- CRUD ACTIONS --- //
  const handleDelete = async (postId) => {
    const token = localStorage.getItem('token');
    if (window.confirm("Are you sure you want to delete this post?")) {
      try {
        await axios.delete(`https://socialconnect-qd0u.onrender.com/post/${postId}`, {
          headers: { Authorization: `Bearer ${token}` }
        });
        getpost(); 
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
      getpost();
    } catch (err) {
      alert("Failed to update post");
    }
  };

  // --- LIKE / DISLIKE / SHARE --- //
  const handleLike = async (postId) => {
    const token = localStorage.getItem('token');
    if (!token) return alert("You must be logged in to like a post.");
    try {
      await axios.post(`https://socialconnect-qd0u.onrender.com/post/${postId}/like`, {}, {
        headers: { Authorization: `Bearer ${token}` }
      });
      getpost(); 
    } catch (err) {}
  };

  const handleDislike = async (postId) => {
    const token = localStorage.getItem('token');
    if (!token) return alert("You must be logged in to dislike a post.");
    try {
      await axios.post(`https://socialconnect-qd0u.onrender.com/post/${postId}/dislike`, {}, {
        headers: { Authorization: `Bearer ${token}` }
      });
      getpost(); 
    } catch (err) {}
  };

  const handleShare = (username) => {
    const profileUrl = `${window.location.origin}/profile/${username}`;
    navigator.clipboard.writeText(profileUrl);
    alert("Profile link copied to clipboard!");
  };

  return (
    <>
      <Navbar currentUser={currentUser} />
      <div className={styles.feed}>
        
        {/* === SEARCH BAR === */}
        {showSearch && (
          <div className={styles.searchContainer}>
            <input 
              type="text" 
              placeholder="Search for a username..." 
              value={searchQuery}
              onChange={handleSearch}
              className={styles.searchInput}
              autoFocus
            />
            {searchResults.length > 0 && (
              <div className={styles.searchResults}>
                {searchResults.map((user) => (
                  <div 
                    key={user._id || user.username} 
                    className={styles.searchResultItem}
                    onClick={() => handleUserClick(user.username)}
                  >
                    <div className={styles.avatarSmall}>
                      {user.username.charAt(0).toUpperCase()}
                    </div>
                    <span>{user.username}</span>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        <div>
          {post.map((p) => {
            const postUsername = p.user?.username || p.user;
            const isOwner = currentUser?.username === postUsername;
            
            // Uses createdAt so time doesn't reset on like!
            const postDate = p.createdAt || p.updatedAt;

            return (
              <div key={p._id} className={styles.card}>
                <div className={styles.caption}>
                  <div className={styles.username} onClick={() => navigate(`/profile/${postUsername}`)} style={{ cursor: 'pointer' }}>
                    {postUsername}
                  </div>

                  {editingPostId === p._id ? (
                    <div>
                      <textarea 
                        className={styles.postInput} 
                        style={{border: '1px solid #e0e0e0', padding: '10px'}}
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
                    // === Applied Link Parser Here ===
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
</button>
{activeCommentPostId === p._id && (
  <Comments postId={p._id} currentUser={currentUser} />
)}
                  
                  {isOwner && (
                    <>
                      <button onClick={() => { setEditingPostId(p._id); setEditContent(p.content); }}>✏️ Edit</button>
                      <button onClick={() => handleDelete(p._id)} style={{ color: '#ff4b2b' }}>🗑️ Delete</button>
                    </>
                  )}
                  
                  <Posttime time={postDate}>{postDate}</Posttime>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </>
  );
}

export default Posts;