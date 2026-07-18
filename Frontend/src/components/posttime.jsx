import React from 'react'

const posttime = ({time}) => {
      console.log(time)
function timeAgo(time) {
  const now = new Date();
  const postDate = new Date(time);
  const diff = (now - postDate) / 1000; // difference in seconds

  if (diff < 60) return `${Math.floor(diff)}s ago`;
  if (diff < 3600) return `${Math.floor(diff / 60)}m ago`;
  if (diff < 86400) return `${Math.floor(diff / 3600)}h ago`;
  if (diff < 604800) return `${Math.floor(diff / 86400)}d ago`;

  return postDate.toLocaleDateString(); // fallback to full date
}

    

  return (
    <div>{timeAgo(time)}</div>
   
  )
}

export default posttime