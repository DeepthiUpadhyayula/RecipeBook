import React, { useState } from 'react';
import { login } from './auth';

const Login = ({ onLoginSuccess }) => {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState(null);

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await login(username, password); // call auth.js
      setError(null);
      onLoginSuccess(); // notify App.js
    } catch (err) {
      setError('Login failed. Check username/password.');
      console.error(err);
    }
  };

  return (
    <div style={{ marginBottom: '20px' }}>
      <h2>Login to Add/Delete Recipes</h2>
      <form onSubmit={handleSubmit}>
        <input
          type="text"
          placeholder="Username"
          value={username}
          onChange={e => setUsername(e.target.value)}
          required
        />
        <input
          type="password"
          placeholder="Password"
          value={password}
          onChange={e => setPassword(e.target.value)}
          required
        />
        <button type="submit">Login</button>
      </form>
      {error && <p style={{ color: 'red' }}>{error}</p>}
    </div>
  );
};

export default Login;
