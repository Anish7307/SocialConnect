
// import { useState } from 'react';
// import { Routes, Route } from "react-router-dom";
// import 'bootstrap/dist/css/bootstrap.min.css';
// import Container from './components/propchildren';
// import Posts from './pages/home';
// import Profile from './pages/profile';

// function App() {
//   // Simulating logged-in user. Update this with your real login state later.
//   const [currentUser, setCurrentUser] = useState({ username: 'Anish' });

//   return (
//     <Container>
//       <Routes>
//         <Route path="/" element={<Posts currentUser={currentUser} />} />
//         <Route path="/search" element={<Posts currentUser={currentUser} showSearch={true} />} />
        
//         {/* Changed to :username to match your backend */}
//         <Route path="/profile/:username" element={<Profile currentUser={currentUser} />} />
//       </Routes>
//     </Container>
//   );
// }

// export default App;
import { useState, useEffect } from 'react';
import { Routes, Route } from "react-router-dom";
import 'bootstrap/dist/css/bootstrap.min.css';
import Container from './components/propchildren';
import Posts from './pages/home';
import Profile from './pages/profile';
import Login from './pages/login';
import Signup from './pages/signup';

function App() {
  const [currentUser, setCurrentUser] = useState(null);

  // Check if user is already logged in when the app loads
  useEffect(() => {
    const token = localStorage.getItem('token');
    const username = localStorage.getItem('username');
    if (token && username) {
      setCurrentUser({ username: username });
    }
  }, []);

  return (
    <Container>
      <Routes>
        <Route path="/" element={<Posts currentUser={currentUser} showSearch={false} />} />
        <Route path="/search" element={<Posts currentUser={currentUser} showSearch={true} />} />
        <Route path="/profile/:username" element={<Profile currentUser={currentUser} />} />
        <Route path="/login" element={<Login setCurrentUser={setCurrentUser} />} />
        <Route path="/signup" element={<Signup />} />
      </Routes>
    </Container>
  );
}

export default App;

