// src/components/display/ResultsDisplay.jsx

import React from 'react';

function ResultsDisplay({ results }) {
  if (!results || !results.finalAssetScores) return null;

  const { criteriaWeights, criteriaCR, finalAssetScores, localAssetWeights } = results;

  // Mengurutkan aset berdasarkan skor tertinggi (peringkat)
  const rankedAssets = Object.entries(finalAssetScores)
    .sort(([, scoreA], [, scoreB]) => scoreB - scoreA);
    
  const getConsistencyStatus = (CR) => {
      return CR < 0.10 ? 
          <span style={{ color: 'green', fontWeight: 'bold' }}> (Konsisten)</span> : 
          <span style={{ color: 'red', fontWeight: 'bold' }}> (TIDAK Konsisten! Harap periksa matriks)</span>;
  };

  return (
    <div>
      <h2>✅ Hasil Perhitungan AHP</h2>
      
      <div style={{ display: 'flex', gap: '40px' }}>
        {/* KOLOM 1: RANKING ASET AKHIR */}
        <div style={{ flex: 1, border: '2px solid #28a745', padding: '15px', borderRadius: '5px' }}>
          <h3>Peringkat Aset Akhir (Bobot Global)</h3>
          <ol>
            {rankedAssets.map(([asset, score], index) => (
              <li key={asset} style={{ marginBottom: '10px', fontSize: '1.1em' }}>
                <strong>{asset}</strong> : <strong>{(score * 100).toFixed(4)}%</strong> <span style={{ fontSize: '0.9em', color: '#666' }}> (Peringkat #{index + 1})</span>
              </li>
            ))}
          </ol>
        </div>

        {/* KOLOM 2: BOBOT KRITERIA */}
        <div style={{ flex: 1 }}>
          {/* BARIS 39: DIKOREKSI untuk menghilangkan sintaks LaTeX yang error */}
          <h3>Bobot Kriteria (W<sub>K</sub>)</h3>
          <p>CR Kriteria: {criteriaCR.toFixed(4)}{getConsistencyStatus(criteriaCR)}</p>
          <table style={{ borderCollapse: 'collapse', width: '100%', fontSize: '0.9em' }}>
              <thead>
                  <tr style={{ backgroundColor: '#eee' }}>
                      <th style={{ border: '1px solid #ddd', padding: '8px' }}>Kriteria</th>
                      <th style={{ border: '1px solid #ddd', padding: '8px' }}>Bobot (%)</th>
                  </tr>
              </thead>
              <tbody>
                  {Object.entries(criteriaWeights).map(([key, weight]) => (
                      <tr key={key}>
                          <td style={{ border: '1px solid #ddd', padding: '8px' }}>{key}</td>
                          <td style={{ border: '1px solid #ddd', padding: '8px', fontWeight: 'bold' }}>{(weight * 100).toFixed(4)}%</td>
                      </tr>
                  ))}
              </tbody>
          </table>
        </div>
      </div>

      <h3 style={{ marginTop: '30px' }}>Detail Bobot Lokal Aset (W<sub>A</sub>)</h3>
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '20px' }}>
        {Object.entries(localAssetWeights).map(([criterion, data]) => (
            <div key={criterion} style={{ flex: 1, minWidth: '300px', padding: '15px', border: '1px dashed #ccc', borderRadius: '5px' }}>
                <h4>{criterion} (CR: {data.CR.toFixed(4)}{getConsistencyStatus(data.CR)})</h4>
                <ul>
                    {Object.entries(data.weights).map(([asset, weight]) => (
                        <li key={asset}>
                            {asset}: <strong>{(weight * 100).toFixed(4)}%</strong>
                        </li>
                    ))}
                </ul>
            </div>
        ))}
      </div>
    </div>
  );
}

export default ResultsDisplay;