import { useState, useEffect } from 'react';
import axios from 'axios';
import styles from '../App.module.css';

function Comments({ postId, currentUser }) {
  const [comments, setComments] = useState([]);
  const [newComment, setNewComment] = useState('');

  // 1. Corrected GET URL
  const fetchComments = async () => {
    try {
      const token = localStorage.getItem('token');
      const res = await axios.get(`https://socialconnect-qd0u.onrender.com/post/${postId}/comment`, {
        headers: { Authorization: `Bearer ${token}` }
      });
      setComments(res.data);
    } catch (err) {
      console.error("Error fetching comments:", err);
    }
  };

  useEffect(() => {
    fetchComments();
  }, [postId]);

  // 2. Corrected POST URL
  const handleAddComment = async (e) => {
    e.preventDefault();
    if (!newComment.trim()) return;

    try {
      const token = localStorage.getItem('token');
      const res = await axios.post(`https://socialconnect-qd0u.onrender.com/post/${postId}/comment`, 
        { text: newComment },
        { headers: { Authorization: `Bearer ${token}` } }
      );
      setComments([...comments, res.data]);
      setNewComment('');
    } catch (err) {
      alert(" Please Login to add comment");
    }
  };




  return (<div className={styles.commentsSection}>
      <h5>Comments</h5>
      
      {/* Container for the comments list */}
      <div className={styles.commentsList}>
        {comments.map(c => (
          <div key={c._id} className={styles.comment}>
            <strong>{c.author?.username || 'Unknown'}</strong>: {c.text}
            {currentUser?.id === c.author?._id && (
              <button 
                className={styles.deleteCommentBtn} 
                onClick={() => handleDeleteComment(c._id)}
              >
                Delete
              </button>
            )}
          </div>
        ))}
      </div>
      <form className={styles.commentForm} onSubmit={handleAddComment}>
        <input className={styles.commentInput}
          value={newComment} 
          onChange={(e) => setNewComment(e.target.value)} 
          placeholder="Write a comment..." 
        />
        <button className={styles.postCommentBtn} type="submit">Post</button>
      </form>
    </div>
  );
}

export default Comments;