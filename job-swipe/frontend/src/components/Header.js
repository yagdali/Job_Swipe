import jobSwipeLogo from '../assets/images/jobswipe-logo.png';
import React, { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { jwtDecode } from 'jwt-decode';
import axios from 'axios';
import { themeSet } from './Darkmode';


export default function Header() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [userName, setUserName] = useState('');
  const navigate = useNavigate();
  const [THEME, SET_THEME] = useState(`LIGHT`); // Used to control the current state being used, either LIGHT or DARK
  let theme = localStorage.getItem(`theme`); // Variable that holds the item from local storage


  // Performs the following operations on a button click
  const DO_ON_CLICK = () => {
    if (localStorage.getItem(`theme`) === `darkmode`){
      themeSet(`lightmode`);
      SET_THEME(`LIGHT`) 
    } else {
      themeSet(`darkmode`);
      SET_THEME(`DARK`);
    }
  }
  

  useEffect(() => {
    const token = localStorage.getItem('token');
    if (token) {
      setIsLoggedIn(true);
      try {
        const decoded = jwtDecode(token);
        const userId = decoded.id || decoded.userId || decoded.sub;

        // fetch user data
        axios.get(`/api/users/${userId}`, {
          headers: { Authorization: `Bearer ${token}` }
        })
        .then(res => {
          setUserName(res.data.name || res.data.firstName); // adjust based on your User model
        })
        .catch(err => {
          console.error("Failed to fetch user info:", err);
        });
      } catch (err) {
        console.error("Invalid token:", err);
      }
    }
  }, []);

  useEffect(() => {
    const savedTheme = localStorage.getItem('theme');
    if (savedTheme === 'lightmode') {
      SET_THEME('LIGHT');
    } else {
      SET_THEME('DARK');
    }
  }, []); 


  const handleLogout = () => {
    localStorage.removeItem('token');
    setIsLoggedIn(false);
    setUserName('');
    navigate('/logIn');
  };

  return (
    <nav className="nav-bar" style={{
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'center',
      padding: '1rem 2rem',
      backgroundColor: '#4ba539',
      boxShadow: '0 2px 4px rgba(0,0,0,0.1)',
      position: 'sticky',
      top: 0,
      zIndex: 1000
    }}>
      <div style={{ display: 'flex', alignItems: 'center' }}>
        <img src={jobSwipeLogo} alt="logo" height="40px" />
      </div>
      <ul style={{
        display: 'flex',
        gap: '2rem',
        alignItems: 'center',
        listStyle: 'none',
        margin: 0,
        padding: 0
      }}>
        <li><Link to="/" style={{ textDecoration: 'none', color: '#333' }}>Home</Link></li>
        <li><Link to="/Help" style={{ textDecoration: 'none', color: '#333' }}>Help</Link></li>
        <li><Link to="/contact-us" style={{ textDecoration: 'none', color: '#333' }}>Contact</Link></li>

        <li>
          <div className="switcher">{ // Contains the toggle checkbox and label
          // If dark mode is selected, the checkbox will appear checked, otherwise it appears unchecked
            theme === "lightmode" && THEME === "LIGHT"?
            <input type="checkbox" id="theme-switcher" className="switcher-checkbox" onChange={DO_ON_CLICK} />
            :
            <input type="checkbox" id="theme-switcher" className="switcher-checkbox" onChange={DO_ON_CLICK} checked/>
            }
            
            
            <label htmlFor="switcher" className="switcher-label">
              <span className="label-BG"/>
              Toggle Dark Mode 
            </label>
            
          </div>
        </li>


        {!isLoggedIn && (
          <li><Link to="/logIn" style={{ textDecoration: 'none', color: '#333' }}>Log In</Link></li>
        )}

        {isLoggedIn && (
          <>
            <li style={{ fontStyle: 'italic', fontweight: 'bold', color: '#0066ff' }}>Welcome back, {userName || "User please"}</li>
            <li><button onClick={handleLogout} style={{
              padding: '0.5rem 1rem',
              backgroundColor: '#66a3ff',
              color: 'white',
              border: 'none',
              borderRadius: '4px',
              cursor: 'pointer'
            }}>Sign Out</button></li>
          </>
        )}
      </ul>
    </nav>
  );
}
