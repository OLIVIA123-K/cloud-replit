import { useSelector } from 'react-redux';
import { useEffect } from 'react';
import './App.css';
import Auth from './Pages/auth/Auth';
import Home from './Pages/home/Home';
import Profile from './Pages/profile/Profile';
import { Routes, Route, Navigate } from 'react-router-dom';

function App() {
  const user = useSelector((state) => state.authReducer.authData?.user);
  
  // If user is not authenticated, redirect to auth page
  if (!user) {
    return (
      <div className="App">
        <div className="blur" style={{ top: '-18%', right: '0' }}></div>
        <div className="blur" style={{ top: '36%', left: '-8rem' }}></div>
        
        <Routes>
          <Route path='/auth' element={<Auth />} />
          <Route path='*' element={<Navigate to='/auth' />} />
        </Routes>
      </div>
    );
  }

  // If user is authenticated, show the main app
  return (
    <div className="App">
      <div className="blur" style={{ top: '-18%', right: '0' }}></div>
      <div className="blur" style={{ top: '36%', left: '-8rem' }}></div>

      <Routes>
        <Route path='/' element={<Navigate to='home' />} />
        <Route path='/home' element={<Home />} />
        <Route path='/auth' element={<Navigate to='/' />} />
        <Route path='/profile/:id' element={<Profile />} />
      </Routes>
    </div>
  );
}

export default App;
