// src/logic/AHPUtils.js

/**
 * Nilai Indeks Random (Random Index - RI) dari Skala Saaty.
 * Digunakan untuk menghitung Consistency Ratio (CR).
 * n = jumlah item (kriteria/aset)
 */
const RI = {
    1: 0.00, 2: 0.00, 3: 0.58, 4: 0.90, 5: 1.12, 6: 1.24, 7: 1.32, 8: 1.41, 9: 1.45, 10: 1.49
};

/**
 * Helper: Membangun Matriks Perbandingan Penuh (A) dari data input perbandingan berpasangan.
 */
const buildMatrix = (items, comparisonMatrix) => {
    const n = items.length;
    const matrix = Array(n).fill(0).map(() => Array(n).fill(0));

    for (let i = 0; i < n; i++) {
        for (let j = 0; j < n; j++) {
            if (i === j) {
                matrix[i][j] = 1; // Diagonal selalu 1
            } else {
                // Gunakan key stabil: item1_vs_item2 di mana item1 < item2
                const item1 = items[Math.min(i, j)];
                const item2 = items[Math.max(i, j)];
                const key = `${item1}_vs_${item2}`;
                
                // Ambil nilai yang tersimpan (selalu i < j)
                const storedValue = comparisonMatrix[key] || 1;
                
                if (i < j) {
                    matrix[i][j] = storedValue; // Nilai asli
                } else {
                    matrix[i][j] = 1 / storedValue; // Nilai kebalikan
                }
            }
        }
    }
    return matrix;
};

/**
 * Helper: Menghitung Lambda Max (λmax), Consistency Index (CI), dan Consistency Ratio (CR).
 */
const calculateConsistencyRatio = (matrix, weights, n) => {
    // 1. Hitung Vektor Tanda (Aw) - Perkalian Matriks A x Bobot w
    let Aw = Array(n).fill(0);
    for (let i = 0; i < n; i++) {
        for (let j = 0; j < n; j++) {
            Aw[i] += matrix[i][j] * weights[j];
        }
    }

    // 2. Hitung Lambda Max (λmax)
    // Lambda Max adalah rata-rata dari rasio (Aw[i] / weights[i])
    let lambdaMax = 0;
    for (let i = 0; i < n; i++) {
        if (weights[i] !== 0) {
            lambdaMax += Aw[i] / weights[i];
        }
    }
    lambdaMax /= n;
    
    // 3. Hitung Consistency Index (CI)
    const CI = (lambdaMax - n) / (n - 1);

    // 4. Hitung Consistency Ratio (CR)
    const randomIndex = RI[n] || 0;
    const CR = (randomIndex > 0) ? CI / randomIndex : 0;
    
    return { CR: Math.abs(CR), lambdaMax }; 
};

/**
 * 1. Fungsi Utama: Menghitung Bobot Prioritas & Consistency Ratio (CR).
 * Menggunakan Pendekatan Rata-rata Geometrik.
 */
export const calculateAHPWeights = (items, comparisonMatrix) => {
    const n = items.length;
    if (n === 0) return { weights: {}, CR: 0 };
    if (n === 1) return { weights: { [items[0]]: 1.0 }, CR: 0 };

    const matrix = buildMatrix(items, comparisonMatrix);
    
    // 1. Hitung Rata-rata Geometrik (Geometric Mean) untuk setiap baris
    const geometricMeans = items.map((_, i) => {
        let product = 1;
        for (let j = 0; j < n; j++) {
            product *= matrix[i][j];
        }
        return Math.pow(product, 1 / n);
    });

    // 2. Normalisasi (Menghitung Bobot Prioritas)
    const sumGeometricMeans = geometricMeans.reduce((sum, gm) => sum + gm, 0);
    const weights = {};
    const weightArray = []; // Array dibutuhkan untuk perhitungan CR

    items.forEach((item, i) => {
        const weight = geometricMeans[i] / sumGeometricMeans;
        weights[item] = weight;
        weightArray.push(weight);
    });

    // 3. Hitung CR
    const { CR } = calculateConsistencyRatio(matrix, weightArray, n);

    return { weights, CR };
};

/**
 * 2. Fungsi untuk Menghitung Skor Global Akhir Aset (Weighted Sum).
 * Skor Aset = SUM (Bobot Kriteria * Bobot Lokal Aset di bawah Kriteria tsb)
 */
export const calculateFinalScore = (assets, criteria, criteriaWeights, localAssetWeights) => {
    let finalScores = {};

    assets.forEach(asset => {
        let totalScore = 0;

        criteria.forEach(criterion => {
            const criterionWeight = criteriaWeights[criterion] || 0;
            const assetLocalWeight = localAssetWeights[criterion]?.weights[asset] || 0;
            
            // Perhitungan Weighted Sum
            totalScore += criterionWeight * assetLocalWeight;
        });

        finalScores[asset] = totalScore;
    });

    // Normalisasi hasil akhir (opsional, tapi umum untuk AHP)
    const totalScoreSum = Object.values(finalScores).reduce((sum, score) => sum + score, 0);
    if (totalScoreSum === 0) return finalScores;

    const normalizedScores = {};
    for (const asset in finalScores) {
        normalizedScores[asset] = finalScores[asset] / totalScoreSum;
    }

    return normalizedScores;
};