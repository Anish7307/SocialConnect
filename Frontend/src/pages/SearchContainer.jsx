import React from 'react';
import styles from '../App.module.css';

function SearchContainer({ searchQuery, onSearch, searchResults, onUserClick }) {
  return (
    <div className={styles.searchContainer}>
      <input 
        type="text" 
        placeholder="Search for a username..." 
        value={searchQuery}
        onChange={onSearch}
        className={styles.searchInput}
      />
      {searchResults.length > 0 && (
        <div className={styles.searchResults}>
          {searchResults.map((user) => (
            <div key={user._id} className={styles.searchResultItem} onClick={() => onUserClick(user.username)}>
              <div className={styles.avatarSmall}>{user.username.charAt(0).toUpperCase()}</div>
              <span>{user.username}</span>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default SearchContainer;