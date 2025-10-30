// src/pages/UserManagement.jsx

import React, { useState } from 'react';

function UserManagement({ users, onAddUser }) {
  const [newUsername, setNewUsername] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [newRole, setNewRole] = useState('User');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (newUsername.trim() === '' || newPassword.trim() === '') {
        alert("Username dan Password harus diisi.");
        return;
    }
    
    // Cek duplikasi
    if (users.some(u => u.username === newUsername)) {
        alert("Username sudah ada!");
        return;
    }

    // Panggil fungsi penambah user dari AHPAssetManager
    onAddUser({ username: newUsername, password: newPassword, role: newRole });
    
    // Reset form
    setNewUsername('');
    setNewPassword('');
    setNewRole('User');
    alert(`Pengguna ${newUsername} (${newRole}) berhasil ditambahkan!`);
  };

  return (
    <div style={styles.container}>
      <h1 style={{marginBottom: '20px'}}>Manajemen Pengguna (Admin)</h1>

      {/* 1. FORM TAMBAH PENGGUNA */}
      <div style={styles.sectionCard}>
        <h3>Tambah Pengguna Baru</h3>
        <form onSubmit={handleSubmit} style={styles.form}>
          <input
            type="text"
            placeholder="Username"
            value={newUsername}
            onChange={(e) => setNewUsername(e.target.value)}
            style={styles.input}
          />
          <input
            type="password"
            placeholder="Password"
            value={newPassword}
            onChange={(e) => setNewPassword(e.target.value)}
            style={styles.input}
          />
          <select value={newRole} onChange={(e) => setNewRole(e.target.value)} style={styles.select}>
            <option value="Admin">Admin</option>
            <option value="User">User</option>
          </select>
          <button type="submit" style={styles.addButton}>Tambah Pengguna</button>
        </form>
      </div>

      {/* 2. DAFTAR PENGGUNA */}
      <div style={styles.sectionCard}>
        <h3>Daftar Pengguna Aktif ({users.length})</h3>
        <table style={styles.table}>
          <thead>
            <tr>
              <th style={styles.th}>Username</th>
              <th style={styles.th}>Password</th>
              <th style={styles.th}>Role</th>
            </tr>
          </thead>
          <tbody>
            {users.map((user, index) => (
              <tr key={index} style={styles.tr}>
                <td style={styles.td}>{user.username}</td>
                <td style={styles.td}>{user.password}</td>
                <td style={styles.td}>{user.role}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

const styles = {
    container: {
        // Style container
    },
    sectionCard: {
        backgroundColor: '#fff',
        padding: '20px',
        borderRadius: '8px',
        boxShadow: '0 2px 4px rgba(0,0,0,0.1)',
        marginBottom: '25px',
        borderLeft: '5px solid #007bff',
    },
    form: {
        display: 'flex',
        gap: '10px',
        marginBottom: '20px',
        alignItems: 'center',
    },
    input: {
        padding: '8px',
        border: '1px solid #ccc',
        borderRadius: '4px',
        flex: 1,
    },
    select: {
        padding: '8px',
        border: '1px solid #ccc',
        borderRadius: '4px',
        width: '100px',
    },
    addButton: {
        padding: '8px 15px',
        backgroundColor: '#28a745',
        color: 'white',
        border: 'none',
        borderRadius: '4px',
        cursor: 'pointer',
    },
    table: {
        width: '100%',
        borderCollapse: 'collapse',
    },
    th: {
        backgroundColor: '#f2f2f2',
        padding: '10px',
        textAlign: 'left',
        borderBottom: '1px solid #ddd',
    },
    td: {
        padding: '10px',
        borderBottom: '1px solid #eee',
    }
};

export default UserManagement;