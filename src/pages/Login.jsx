// src/pages/Login.jsx

import React, { useState } from 'react';

function Login({ onLogin }) { // onLogin adalah fungsi handleLogin dari AHPAssetManager
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');

  const handleLogin = (e) => {
    e.preventDefault();
    
    // Panggil fungsi onLogin, yang akan menangani otentikasi di AHPAssetManager
    // Fungsi ini mengembalikan TRUE jika berhasil login
    const success = onLogin(e, username, password); 
    
    if (!success) {
        alert('Login Gagal: Username atau Password salah. (Gunakan admin:123, user:123, atau editor:456)');
    }
  };

  return (
    <div style={styles.container}>
      <div style={styles.card}>
        <h2>Login Aplikasi AHP</h2>
        <form onSubmit={handleLogin} style={styles.form}>
          <input
            type="text"
            placeholder="Username (e.g., admin / user)"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            style={styles.input}
            required
          />
          <input
            type="password"
            placeholder="Password (123)"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            style={styles.input}
            required
          />
          <button type="submit" style={styles.button}>
            Login
          </button>
        </form>
      </div>
    </div>
  );
}

const styles = {
  container: {
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    minHeight: '100vh',
    backgroundColor: '#f0f0f0',
  },
  card: {
    padding: '30px',
    backgroundColor: 'white',
    borderRadius: '8px',
    boxShadow: '0 4px 10px rgba(0,0,0,0.1)',
    width: '350px',
    textAlign: 'center',
  },
  form: {
    display: 'flex',
    flexDirection: 'column',
    gap: '15px',
  },
  input: {
    padding: '10px',
    border: '1px solid #ccc',
    borderRadius: '4px',
  },
  button: {
    padding: '10px',
    backgroundColor: '#007bff',
    color: 'white',
    border: 'none',
    borderRadius: '4px',
    cursor: 'pointer',
    transition: 'background-color 0.2s',
  },
};

export default Login;