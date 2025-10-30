// src/components/forms/CriteriaInput.jsx

import React, { useState } from 'react';

function CriteriaInput({ criteria, setCriteria, assets, setAssets }) {
  const [newCriterion, setNewCriterion] = useState('');
  const [newAsset, setNewAsset] = useState('');

  // --- Handler Kriteria ---
  const handleAddCriterion = () => {
    if (newCriterion.trim() && !criteria.includes(newCriterion.trim())) {
      setCriteria([...criteria, newCriterion.trim()]);
      setNewCriterion('');
    }
  };

  const handleRemoveCriterion = (itemToRemove) => {
    setCriteria(criteria.filter(c => c !== itemToRemove));
  };

  // --- Handler Aset ---
  const handleAddAsset = () => {
    if (newAsset.trim() && !assets.includes(newAsset.trim())) {
      setAssets([...assets, newAsset.trim()]);
      setNewAsset('');
    }
  };

  const handleRemoveAsset = (itemToRemove) => {
    setAssets(assets.filter(a => a !== itemToRemove));
  };

  return (
    <div>
      <h2>1. Input Kriteria dan Aset</h2>
      
      <div style={{ display: 'flex', gap: '30px' }}>
        {/* KOTAK INPUT KRITERIA */}
        <div style={{ flex: 1 }}>
          <h3>Kriteria Keputusan</h3>
          <input
            type="text"
            value={newCriterion}
            onChange={(e) => setNewCriterion(e.target.value)}
            placeholder="Contoh: Biaya, Risiko"
            onKeyPress={(e) => {
              if (e.key === 'Enter') handleAddCriterion();
            }}
            style={{ padding: '8px', width: '70%' }}
          />
          <button onClick={handleAddCriterion} style={{ padding: '8px 15px', marginLeft: '10px' }}>Tambah</button>
          
          <ul style={{ listStyleType: 'disc', paddingLeft: '20px', marginTop: '10px' }}>
            {criteria.map((c, index) => (
              <li key={index} style={{ marginBottom: '5px' }}>
                {c} 
                <button onClick={() => handleRemoveCriterion(c)} style={{ marginLeft: '10px', background: 'red', color: 'white', border: 'none', cursor: 'pointer', padding: '3px 8px', borderRadius: '4px' }}>Hapus</button>
              </li>
            ))}
          </ul>
        </div>

        {/* KOTAK INPUT ASET */}
        <div style={{ flex: 1 }}>
          <h3>Aset (Alternatif)</h3>
          <input
            type="text"
            value={newAsset}
            onChange={(e) => setNewAsset(e.target.value)}
            placeholder="Contoh: Server A, Mesin B"
            onKeyPress={(e) => {
              if (e.key === 'Enter') handleAddAsset();
            }}
            style={{ padding: '8px', width: '70%' }}
          />
          <button onClick={handleAddAsset} style={{ padding: '8px 15px', marginLeft: '10px' }}>Tambah</button>
          
          <ul style={{ listStyleType: 'disc', paddingLeft: '20px', marginTop: '10px' }}>
            {assets.map((a, index) => (
              <li key={index} style={{ marginBottom: '5px' }}>
                {a} 
                <button onClick={() => handleRemoveAsset(a)} style={{ marginLeft: '10px', background: 'red', color: 'white', border: 'none', cursor: 'pointer', padding: '3px 8px', borderRadius: '4px' }}>Hapus</button>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}

export default CriteriaInput;