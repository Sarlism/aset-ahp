// src/pages/Dashboard.jsx

import React from 'react';

// Data Dummy untuk Dashboard (Gantilah dengan hasil AHP sesungguhnya nanti)
const dummyAHPResults = {
    rankedAssets: [
        { name: 'Server A', score: 0.45, rank: 1, maintenance: 'Rendah' },
        { name: 'Gedung C', score: 0.32, rank: 2, maintenance: 'Sedang' },
        { name: 'Mesin B', score: 0.23, rank: 3, maintenance: 'Tinggi' }
    ],
    criteria: [
        { name: 'Biaya', weight: 0.55 },
        { name: 'Risiko', weight: 0.30 },
        { name: 'Strategis', weight: 0.15 }
    ],
    consistency: 0.087 // CR < 0.10
};


function Dashboard() {
    const { rankedAssets, criteria, consistency } = dummyAHPResults;

    const DashboardCard = ({ title, value, color }) => (
        <div style={{ ...styles.card, backgroundColor: color || '#fff' }}>
            <h4 style={styles.cardTitle}>{title}</h4>
            <p style={styles.cardValue}>{value}</p>
        </div>
    );

    return (
        <div style={styles.container}>
            <h2>Dashboard Ringkasan Aset</h2>
            <p>Ringkasan Kinerja Aset berdasarkan Analisis Hierarki Proses (AHP).</p>

            {/* BARIS RINGKASAN ATAS */}
            <div style={styles.summaryRow}>
                <DashboardCard 
                    title="Aset Prioritas Tertinggi" 
                    value={rankedAssets[0].name} 
                    color="#e0f7fa" 
                />
                <DashboardCard 
                    title="Bobot Kriteria Terbesar" 
                    value={`${criteria[0].name} (${(criteria[0].weight * 100).toFixed(0)}%)`}
                    color="#fff3e0" 
                />
                <DashboardCard 
                    title="Rasio Konsistensi (CR)" 
                    value={consistency.toFixed(3)}
                    color={consistency < 0.10 ? '#e8f5e9' : '#ffebee'} 
                />
                <DashboardCard 
                    title="Status Keputusan" 
                    value={consistency < 0.10 ? 'Konsisten' : 'Perlu Review'}
                    color={consistency < 0.10 ? '#a5d6a7' : '#ef9a9a'}
                />
            </div>
            
            {/* AREA UTAMA: PERINGKAT ASET */}
            <h3>Peringkat Aset Berdasarkan Skor AHP</h3>
            <table style={styles.table}>
                <thead>
                    <tr>
                        <th style={styles.th}>Peringkat</th>
                        <th style={styles.th}>Nama Aset</th>
                        <th style={styles.th}>Skor AHP (%)</th>
                        <th style={styles.th}>Prioritas Perawatan</th>
                    </tr>
                </thead>
                <tbody>
                    {rankedAssets.map((asset) => (
                        <tr key={asset.name} style={styles.tr}>
                            <td style={styles.td}>#{asset.rank}</td>
                            <td style={styles.td}><strong>{asset.name}</strong></td>
                            <td style={styles.td}>{(asset.score * 100).toFixed(2)}%</td>
                            <td style={styles.td}>{asset.maintenance}</td>
                        </tr>
                    ))}
                </tbody>
            </table>
            
            {/* Bobot Kriteria Ringkasan */}
            <h3>Kontribusi Kriteria Utama</h3>
            <ul style={styles.list}>
                {criteria.map((c) => (
                    <li key={c.name} style={styles.listItem}>
                        <strong>{c.name}:</strong> {(c.weight * 100).toFixed(1)}%
                    </li>
                ))}
            </ul>

        </div>
    );
}

const styles = {
    container: {
        // Style kontainer disesuaikan dengan padding di AHPAssetManager
    },
    summaryRow: {
        display: 'flex',
        gap: '20px',
        marginBottom: '30px',
        flexWrap: 'wrap',
    },
    card: {
        flex: 1,
        minWidth: '200px',
        padding: '15px',
        borderRadius: '8px',
        boxShadow: '0 4px 6px rgba(0,0,0,0.1)',
        border: '1px solid #eee',
    },
    cardTitle: {
        margin: '0 0 10px 0',
        fontSize: '0.9em',
        color: '#555',
    },
    cardValue: {
        margin: 0,
        fontSize: '1.8em',
        fontWeight: 'bold',
        color: '#007bff',
    },
    table: {
        width: '100%',
        borderCollapse: 'collapse',
        marginBottom: '20px',
        backgroundColor: '#fff',
        boxShadow: '0 2px 4px rgba(0,0,0,0.05)',
    },
    th: {
        backgroundColor: '#007bff',
        color: 'white',
        padding: '12px',
        textAlign: 'left',
        border: '1px solid #ddd',
    },
    td: {
        padding: '10px',
        border: '1px solid #ddd',
        fontSize: '0.9em',
    },
    tr: {
        borderBottom: '1px solid #eee',
    },
    list: {
        listStyle: 'none',
        padding: 0,
    },
    listItem: {
        padding: '5px 0',
        borderBottom: '1px dotted #eee',
    }
};

export default Dashboard;