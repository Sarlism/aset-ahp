// src/components/forms/ComparisonMatrix.jsx

import React from 'react';

// Skala Saaty (Nilai numerik)
const saatyScaleValues = [1, 2, 3, 4, 5, 6, 7, 8, 9]; 

const getScaleLabel = (value) => {
    switch (value) {
        case 1: return '1 - Sama Penting';
        case 3: return '3 - Sedikit Lebih Penting';
        case 5: return '5 - Jelas Lebih Penting';
        case 7: return '7 - Sangat Lebih Penting';
        case 9: return '9 - Mutlak Lebih Penting';
        default: return value.toString();
    }
};

function ComparisonMatrix({ items, comparisonData, setComparisonData, title = "Matriks Perbandingan Berpasangan" }) {
  
    const handleChange = (item1, item2, value) => {
        const numValue = parseFloat(value);
        if (isNaN(numValue) || numValue <= 0) return; 

        const sortedItems = [item1, item2].sort();
        const key = `${sortedItems[0]}_vs_${sortedItems[1]}`;
        
        let finalValue = numValue;

        if (item1 !== sortedItems[0] && numValue !== 1) {
             finalValue = 1 / numValue;
        }

        setComparisonData(prev => ({
            ...prev,
            [key]: finalValue,
        }));
    };

    const getValueForDisplay = (rowItem, colItem) => {
        if (rowItem === colItem) return 1;

        const sortedItems = [rowItem, colItem].sort();
        const key = `${sortedItems[0]}_vs_${sortedItems[1]}`;
        const storedValue = comparisonData[key] || 1;

        if (rowItem === sortedItems[0]) {
            return storedValue;
        } else {
            return 1 / storedValue;
        }
    };

    return (
        <div style={{ overflowX: 'auto' }}>
            {/* Menggunakan dangerouslySetInnerHTML untuk judul */}
            <h3 dangerouslySetInnerHTML={{ __html: title }} /> 
            <table style={{ borderCollapse: 'collapse', width: '100%', minWidth: '400px', fontSize: '0.9em' }}>
                <thead>
                    <tr style={{ backgroundColor: '#f2f2f2' }}>
                        <th style={{ border: '1px solid #ddd', padding: '8px' }}>Bandingkan</th>
                        {items.map((item, index) => <th key={index} style={{ border: '1px solid #ddd', padding: '8px' }}>{item}</th>)}
                    </tr>
                </thead>
                <tbody>
                    {items.map((rowItem, rowIndex) => (
                        <tr key={rowIndex}>
                            <td style={{ border: '1px solid #ddd', padding: '8px', fontWeight: 'bold' }}>{rowItem}</td>
                            {items.map((colItem, colIndex) => (
                                <td key={colIndex} style={{ border: '1px solid #ddd', padding: '8px' }}>
                                    {rowIndex === colIndex ? (
                                        // BARIS 72: DIKOREKSI menjadi <strong>1</strong>
                                        <strong>1</strong> 
                                    ) : colIndex > rowIndex ? (
                                        // Input hanya di bagian atas diagonal
                                        <select
                                            value={getValueForDisplay(rowItem, colItem)}
                                            onChange={(e) => handleChange(rowItem, colItem, e.target.value)}
                                        >
                                            {saatyScaleValues.map((val, idx) => (
                                                <option key={idx} value={val}>
                                                    {getScaleLabel(val)}
                                                </option>
                                            ))}
                                        </select>
                                    ) : (
                                        // Tampilkan Kebalikan
                                        <span style={{ color: '#007bff', fontWeight: 'bold' }}>
                                            {(1 / getValueForDisplay(colItem, rowItem)).toFixed(3)}
                                        </span>
                                    )}
                                </td>
                            ))}
                        </tr>
                    ))}
                </tbody>
            </table>
            <p style={{ fontSize: '0.8em', marginTop: '10px' }}>*Input hanya pada sel `select` (di atas diagonal utama).</p>
        </div>
    );
}

export default ComparisonMatrix;