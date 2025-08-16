// src/pages/LogIn.js
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';

const LogIn = ({ onLoginSuccess }) => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [name, setName] = useState('');
  const [role, setRole] = useState('employee'); // Default role is employee
  const [error, setError] = useState('');
  const [message, setMessage] = useState('');
  const [isSignUp, setIsSignUp] = useState(false); // Toggle between login and signup
  const navigate = useNavigate();



  const handleLogin = async (e) => {
    e.preventDefault();

    try {
      const res = await fetch('http://localhost:4000/api/auth/login', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ email, password }),
      });

      const data = await res.json();

      if (!res.ok) {
        setError(data.error || 'Login failed');
        return;
      }

      setMessage(data.message || 'Logged in!');

      // Save token to localStorage
      const { token, user } = data; 
      localStorage.setItem('token', data.token);
      localStorage.setItem("userId", data.user.id);
      localStorage.setItem("token", data.token);
      axios.defaults.headers.common['Authorization'] = `Bearer ${token}`;

      // Trigger parent function to save user info
      if (onLoginSuccess) {
        onLoginSuccess(data.user);
      }

      setTimeout(() => {
        navigate('/');
      }, 1500);

    } catch (err) {
      console.error('Login error:', err);
      setError('Something went wrong');
    }
  };



  // Handle SignUp
  const handleSignUp = async (e) => {
    e.preventDefault();

    if (!email || !password || !name || !role) {
      setError('All fields are required');
      return;
    }

    try {
      const res = await fetch('http://localhost:4000/api/auth/register', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ email, password, name, role }),  // Send name, email, password, and role
      });

      const data = await res.json();

      if (!res.ok) {
        setError(data.error || 'Sign up failed');
        return;
      }

      setMessage(data.message || 'Account created successfully!');
      setTimeout(() => {
        setIsSignUp(false); // Switch to login after successful sign-up
      }, 1500);

    } catch (err) {
      console.error('Sign up error:', err);
      setError('Something went wrong');
    }
  };


  return (
    <div className="login-container">
      <h2>{isSignUp ? 'Create an Account' : 'Welcome to Job Swipe!'}</h2>
      <p>{isSignUp ? 'Enter your details to create an account' : 'Enter your email and password'}</p>

      <form onSubmit={isSignUp ? handleSignUp : handleLogin}>
        <div className="input-group">
          <input
            type="email"
            placeholder="Email"
            value={email}
            onChange={e => setEmail(e.target.value)}
            required
          />
        </div>

        {isSignUp && (
          <>
            <div className="input-group">
              <input
                type="text"
                placeholder="Username"
                value={name}
                onChange={e => setName(e.target.value)}
                required
              />
            </div>

            <div className="input-group">
              <label htmlFor="role">Role:</label>
              <select
                id="role"
                value={role}
                onChange={e => setRole(e.target.value)}
                required
              >
                <option value="employee">Employee</option>
                <option value="employer">Employer</option>
              </select>
            </div>
          </>
        )}

        <div className="input-group">
          <input
            type="password"
            placeholder="Password"
            value={password}
            onChange={e => setPassword(e.target.value)}
            required
          />
        </div>

        <button type="submit">{isSignUp ? 'Sign Up' : 'Log In'}</button>

        <p className="toggle-link">
          {isSignUp ? (
            <button type="button" onClick={() => setIsSignUp(false)} className="link-button">
              Already have an account? Log In
            </button>
          ) : (
            <button type="button" onClick={() => setIsSignUp(true)} className="link-button">
              Don't have an account? Sign Up
            </button>
          )}
        </p>

        {error && <p style={{ color: 'red' }}>{error}</p>}
        {message && <p style={{ color: 'green' }}>{message}</p>}
      </form>
    </div>
  );
};


export default LogIn;
