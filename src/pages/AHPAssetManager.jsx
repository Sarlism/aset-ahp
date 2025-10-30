// src/pages/AHPAssetManager.jsx

import React, { useState } from 'react';
// Import Logika AHP
import { calculateAHPWeights, calculateFinalScore } from '../logic/AHPUtils'; 

// Import Komponen UI & AHP
import CriteriaInput from '../components/forms/CriteriaInput';
import ComparisonMatrix from '../components/forms/ComparisonMatrix'; 
import ResultsDisplay from '../components/display/ResultsDisplay';
import Navbar from '../components/ui/Navbar'; 
import Sidebar from '../components/ui/Sidebar'; 
import Dashboard from './Dashboard'; 
import Login from './Login'; 
import UserManagement from './UserManagement'; 

// Data Awal AHP
const initialCriteria = ['Biaya', 'Risiko', 'Strategis'];
const initialAssets = ['Server A', 'Mesin B', 'Gedung C'];

function AHPAssetManager() {
  // === STATE AUTENTIKASI & PENGGUNA ===
  const [user, setUser] = useState(null); // { username: 'Admin User', role: 'Admin' }
  
  // STATE BARU: Daftar Pengguna Global (Simulasi Database)
  const [allUsers, setAllUsers] = useState([
    { username: 'admin', password: '123', role: 'Admin' },
    { username: 'editor', password: '456', role: 'Admin' },
    { username: 'user', password: '123', role: 'User' },
  ]);
  
  // State Navigasi
  const [currentPage, setCurrentPage] = useState('Dashboard'); 
  const [isSidebarOpen, setIsSidebarOpen] = useState(true); 
  
  // State AHP
  const [criteria, setCriteria] = useState(initialCriteria);
  const [assets, setAssets] = useState(initialAssets);
  const [criteriaComparisonMatrix, setCriteriaComparisonMatrix] = useState({});
  const [assetComparisons, setAssetComparisons] = useState({});
  const [results, setResults] = useState(null);

  // --- HANDLERS AUTENTIKASI ---
  
  // Fungsi untuk Menambah Pengguna ke state allUsers
  const handleAddUser = (newUser) => {
    setAllUsers(prevUsers => [...prevUsers, newUser]);
  };

  // Fungsi Login yang mengecek ke state allUsers
  const handleLogin = (e, username, password) => { 
    // e.preventDefault() tidak lagi diperlukan di sini karena sudah dipanggil di Login.jsx
    
    const foundUser = allUsers.find(
        u => u.username === username && u.password === password
    );

    if (foundUser) {
        setUser({ username: foundUser.username, role: foundUser.role });
        setCurrentPage('Dashboard');
        return true; // Login Berhasil
    }
    return false; // Login Gagal
  };

  const handleLogout = () => {
    setUser(null);
    setResults(null); 
  };
  // -------------------------

  // --- HANDLERS UI & NAVIGASI ---
  const toggleSidebar = () => { /* Sidebar permanen */ };
  
  const navigateTo = (pageName) => {
      setCurrentPage(pageName);
  };

  // --- HANDLERS AHP (Logika Perhitungan) ---
  const handleAssetComparisonChange = (criterionName, newMatrixData) => {
    setAssetComparisons(prev => ({
        ...prev,
        [criterionName]: newMatrixData,
    }));
  };

  const handleCalculateAHP = () => {
    // Pengecekan Peran: Hanya Admin yang bisa menghitung
    if (user.role !== 'Admin') {
        alert("Akses Ditolak. Hanya Admin yang dapat melakukan perhitungan AHP.");
        return;
    }

    try {
      if (criteria.length < 2 || assets.length < 2) {
        alert("Mohon masukkan minimal 2 Kriteria dan 2 Aset untuk perbandingan.");
        return;
      }
      
      const { weights: criteriaWeights, CR: criteriaCR } = calculateAHPWeights(criteria, criteriaComparisonMatrix);
      let localAssetWeights = {}; 
      let overallConsistent = criteriaCR < 0.10;

      criteria.forEach(criterion => {
          const matrixData = assetComparisons[criterion] || {}; 
          const { weights: assetW, CR: assetCR } = calculateAHPWeights(assets, matrixData);
          
          localAssetWeights[criterion] = {
              weights: assetW,
              CR: assetCR
          };

          if (assetCR >= 0.10) {
             overallConsistent = false;
          }
      });
      
      const finalAssetScores = calculateFinalScore(assets, criteria, criteriaWeights, localAssetWeights);

      setResults({
        criteriaWeights,
        criteriaCR,
        localAssetWeights,
        finalAssetScores
      });
      
      alert(`Perhitungan Selesai! Sekarang Anda dapat melihat Laporan Akhir.`);
      
      navigateTo('Laporan Akhir');

    } catch (error) {
      alert(`Perhitungan Gagal: ${error.message}`);
      console.error(error);
    }
  };

  // --- RENDERING KONTEN BERDASARKAN HALAMAN AKTIF ---
  const renderContent = () => {
    const isUserAdmin = user && user.role === 'Admin';
    
    // Pesan Akses Ditolak
    const restrictedAccess = (
        <p style={{ color: 'red', padding: '20px', border: '1px solid #ffcccc', backgroundColor: '#fff0f0' }}>
            Akses Ditolak. Halaman ini hanya dapat diakses oleh Admin.
        </p>
    );

    if (currentPage === 'Dashboard') {
        return <Dashboard results={results} />;
    }
    
    // 1. HALAMAN LAPORAN AKHIR
    if (currentPage === 'Laporan Akhir') {
        return (
            <>
                <h1 style={{ marginBottom: '30px', marginTop: '10px' }}>Laporan Hasil AHP</h1>
                <p>Ringkasan bobot prioritas kriteria, bobot lokal aset, dan peringkat akhir.</p>
                {results ? (
                    <ResultsDisplay results={results} />
                ) : (
                    <p style={{ color: 'red', padding: '20px', border: '1px solid #ffcccc', backgroundColor: '#fff0f0' }}>
                        ⚠️ Hasil belum tersedia. Silakan isi matriks perbandingan dan lakukan perhitungan.
                    </p>
                )}
            </>
        );
    }
    
    // 2. HALAMAN MANAJEMEN PENGGUNA (Hanya Admin)
    if (currentPage === 'User Management') {
        return isUserAdmin ? (
            <UserManagement 
                users={allUsers} 
                onAddUser={handleAddUser}
            />
        ) : restrictedAccess;
    }

    // 3. HALAMAN INPUT KRITERIA (Hanya Admin)
    if (currentPage === 'Input Kriteria') {
        return isUserAdmin ? (
            <>
                <h1 style={{ marginBottom: '30px', marginTop: '10px' }}>Input Kriteria AHP</h1>
                <CriteriaInput 
                    criteria={criteria} 
                    setCriteria={setCriteria} 
                    assets={assets} 
                    setAssets={setAssets} 
                    showCriteriaOnly={true} 
                />
            </>
        ) : restrictedAccess;
    }

    // 4. HALAMAN INPUT ASET (Hanya Admin)
    if (currentPage === 'Input Aset') {
        return isUserAdmin ? (
            <>
                <h1 style={{ marginBottom: '30px', marginTop: '10px' }}>Input Aset/Alternatif</h1>
                <CriteriaInput 
                    criteria={criteria} 
                    setCriteria={setCriteria} 
                    assets={assets} 
                    setAssets={setAssets} 
                    showAssetsOnly={true} 
                />
            </>
        ) : restrictedAccess;
    }
    
    // 5. PERBANDINGAN MATRIKS (Hanya Admin)
    if (currentPage === 'AHP Matriks') {
        return isUserAdmin ? (
            <>
                <h1 style={{ marginBottom: '30px', marginTop: '10px' }}>Perbandingan Matriks</h1>
                
                {/* PERBANDINGAN KRITERIA */}
                <h2>1. Matriks Perbandingan Kriteria</h2>
                <ComparisonMatrix
                    items={criteria}
                    comparisonData={criteriaComparisonMatrix}
                    setComparisonData={setCriteriaComparisonMatrix}
                    title="Bandingkan Kriteria (Tujuan: Mendapatkan Bobot Kriteria)"
                />
                
                <hr />
                
                {/* PERBANDINGAN ASET UNTUK SETIAP KRITERIA */}
                <h2>2. Matriks Perbandingan Aset</h2>
                <p>Lakukan perbandingan berpasangan aset (Alternatif) berdasarkan setiap kriteria.</p>

                {criteria.map((criterionName, index) => (
                    <div key={index} style={{ marginBottom: '25px', border: '1px solid #007bff20', padding: '15px', borderRadius: '5px' }}>
                        <ComparisonMatrix
                            items={assets}
                            comparisonData={assetComparisons[criterionName] || {}}
                            setComparisonData={(newMatrixData) => handleAssetComparisonChange(criterionName, newMatrixData)}
                            title={`Perbandingan Aset Berdasarkan Kriteria: <strong>${criterionName}</strong>`}
                        />
                    </div>
                ))}
                
                <button 
                    onClick={handleCalculateAHP} 
                    style={{ padding: '15px 30px', marginTop: '20px', backgroundColor: '#28a745', color: 'white', border: 'none', cursor: 'pointer', borderRadius: '5px', fontSize: '1.1em' }}
                >
                    LAKUKAN PERHITUNGAN AHP LENGKAP
                </button>
            </>
        ) : restrictedAccess;
    }
    
    return <h2>Halaman Tidak Ditemukan</h2>;
  };

  // KONDISI UTAMA: JIKA BELUM LOGIN, TAMPILKAN HALAMAN LOGIN
  if (!user) {
      return <Login onLogin={handleLogin} />; 
  }

  return (
    <div>
      {/* 1. NAVBAR */}
      <Navbar toggleSidebar={toggleSidebar} user={user} onLogout={handleLogout} />
      
      {/* 2. CONTAINER UTAMA DENGAN FLEXBOX */}
      <div style={{ display: 'flex', minHeight: 'calc(100vh - 50px)' }}> 
          
          {/* SIDEBAR - Menerima peran untuk filter menu dan Logout */}
          <Sidebar 
            navigateTo={navigateTo} 
            activePage={currentPage} 
            userRole={user.role} 
            onLogout={handleLogout}
          /> 

          {/* KONTEN UTAMA - Render Konten berdasarkan currentPage */}
          <div style={{ flex: 1, padding: '20px', overflowY: 'auto' }}>
            {renderContent()}
          </div>
      </div>
    </div>
  );
}

export default AHPAssetManager;