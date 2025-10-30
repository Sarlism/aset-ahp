// src/components/ui/Navbar.jsx

import React from 'react';

function Navbar({ toggleSidebar }) {
  return (
    <header style={styles.header}>
      {/* Tombol Menu disembunyikan */}
      <div style={styles.menuButton}>☰</div> 
      <div style={styles.titleContainer}>
        <h1 style={styles.title}>Aset Ahp</h1>
      </div>
      {/* Placeholder untuk menu kanan seperti Contact, Support, Account */}
      <div style={styles.rightMenu}>
        <span>Contact</span> | <span>Support</span> | <span>Account</span>
      </div>
    </header>
  );
}

const styles = {
  header: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: '0 20px',
    // WARNA GELAP SEPERTI DI GAMBAR
    backgroundColor: '#343a40', 
    color: 'white',
    boxShadow: '0 2px 4px rgba(0,0,0,0.1)',
    
    height: '50px', 
    position: 'sticky', 
    top: 0,
    zIndex: 1000, 
    fontSize: '0.9em'
  },
  titleContainer: {
    flexGrow: 1,
    textAlign: 'left',
    paddingLeft: '10px' // Sedikit ruang dari tepi kiri
  },
  title: {
    margin: 0,
    fontSize: '1.0em', // Dikecilkan agar sesuai dengan font navbar
    fontWeight: 'bold',
    color: '#ddd'
  },
  menuButton: {
    display: 'none', // Sembunyikan tombol menu
  },
  rightMenu: {
    display: 'flex',
    gap: '15px',
    cursor: 'pointer'
  }
};

export default Navbar;