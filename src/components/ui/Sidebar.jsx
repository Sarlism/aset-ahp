// src/components/ui/Sidebar.jsx

import React, { useState } from 'react';

// Daftar Menu AHP dengan targetPage yang unik dan pembatasan peran
const menuItems = [
    { name: "Dashboard", targetPage: "Dashboard", role: ['Admin', 'User'] },
    // MENU MANAJEMEN PENGGUNA BARU
    { name: "Manajemen Pengguna", targetPage: "User Management", role: ['Admin'] }, 
    { name: "Input Kriteria", targetPage: "Input Kriteria", role: ['Admin'] }, 
    { name: "Input Aset", targetPage: "Input Aset", role: ['Admin'] },      
    { name: "Perbandingan Matriks", targetPage: "AHP Matriks", role: ['Admin'] },
    { name: "Hasil & Laporan", targetPage: "Laporan Akhir", role: ['Admin', 'User'] } 
];

function Sidebar({ isOpen, toggleSidebar, navigateTo, activePage, userRole, onLogout }) {
  // State untuk melacak item yang aktif (di Sidebar)
  const [activeItem, setActiveItem] = useState("Dashboard");

  const handleMenuClick = (item) => {
      // 1. Update highlight di Sidebar
      setActiveItem(item.name);
      
      // 2. Panggil fungsi navigasi
      navigateTo(item.targetPage);
  };
  
  // Filter menu berdasarkan peran pengguna (userRole)
  const filteredMenuItems = menuItems.filter(item => item.role.includes(userRole));


  return (
    <div style={styles.sidebar}> 
      <div style={styles.sidebarHeader}>
        <h3 style={styles.logoTitle}>AHP MANAGER</h3> 
      </div>
      
      <div style={styles.searchBox}>
        {/* Informasi Pengguna yang Sedang Login */}
        <p style={{ margin: '5px 0', fontSize: '0.9em' }}>Logged in as: <strong>{userRole}</strong></p>
      </div>

      <ul style={styles.menuList}>
        {filteredMenuItems.map((item) => {
            const isActive = activeItem === item.name;
            
            // Logika untuk menampilkan 'Hasil & Laporan' dengan highlight terpisah
            const displayItem = item.name === "Hasil & Laporan" ? (
                <>
                    Hasil &nbsp;
                    <span style={isActive ? styles.activeTextHighlight : {}}>
                         Laporan
                    </span>
                </>
            ) : (
                item.name
            );

            return (
                <li
                    key={item.name}
                    style={{ 
                        ...styles.menuItem,
                        backgroundColor: isActive ? '#b3d9ff' : 'transparent',
                    }}
                    onClick={() => handleMenuClick(item)}
                >
                    {displayItem}
                </li>
            );
        })}
      </ul>

      {/* TOMBOL LOGOUT */}
      <div style={styles.footer}>
        <button onClick={onLogout} style={styles.logoutButton}>
            🚪 Logout ({userRole})
        </button>
      </div>
    </div>
  );
}

const styles = {
  sidebar: {
    width: '250px',
    height: '100%', 
    backgroundColor: '#e6f7ff', 
    backgroundImage: 'linear-gradient(to bottom, #d6eaff, #f0f8ff)', 
    color: '#333',
    paddingTop: '20px', 
    boxShadow: '2px 0 5px rgba(0,0,0,0.1)',
    display: 'flex',
    flexDirection: 'column', 
    justifyContent: 'space-between',
  },
  sidebarHeader: {
    padding: '0 15px 15px',
    borderBottom: '1px solid #cceeff',
  },
  logoTitle: {
    margin: 0,
    fontSize: '1.8em',
    color: '#007bff', 
    fontWeight: '800',
  },
  searchBox: {
    padding: '15px',
    borderBottom: '1px solid #cceeff',
  },
  menuList: {
    listStyle: 'none',
    padding: '10px 0',
    margin: 0,
    flexGrow: 1, 
  },
  menuItem: {
    padding: '12px 15px',
    cursor: 'pointer',
    color: '#333',
    transition: 'background-color 0.2s',
    fontWeight: '500', 
    backgroundColor: 'transparent',
  },
  activeTextHighlight: {
    backgroundColor: '#007bff', 
    color: 'white', 
    padding: '2px 5px',
    borderRadius: '3px',
    fontWeight: 'bold',
  },
  footer: {
    padding: '15px',
    borderTop: '1px solid #cceeff',
  },
  logoutButton: {
    width: '100%',
    padding: '10px',
    backgroundColor: '#ff5c5c',
    color: 'white',
    border: 'none',
    borderRadius: '4px',
    cursor: 'pointer',
  }
};

export default Sidebar;