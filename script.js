const fruitsLevel1 = [
    { name: "Apel", image: "assets/apel.png" },
    { name: "Pisang", image: "assets/pisang.png" },
    { name: "Jeruk", image: "assets/jeruk.png" },
    { name: "Mangga", image: "assets/mangga.png" },
    { name: "Anggur", image: "assets/anggur.png" },
    { name: "Semangka", image: "assets/semangka.png" },
    { name: "Nanas", image: "assets/nanas.png" },
    { name: "Melon", image: "assets/melon.png" },
    { name: "Pepaya", image: "assets/pepaya.png" },
    { name: "Kelapa", image: "assets/kelapa.png" },
    { name: "Tomat", image: "assets/tomat.png" },
    { name: "Stroberi", image: "assets/stroberi.png" }
];

const fruitsLevel2 = [
    { name: "Belimbing", image: "assets/belimbing.png" },
    { name: "Duku", image: "assets/duku.png" },
    { name: "Durian", image: "assets/durian.png" },
    { name: "Jambu Air", image: "assets/jambu_air.png" },
    { name: "Jambu Biji", image: "assets/jambu_biji.png" },
    { name: "Kelengkeng", image: "assets/kelengkeng.png" },
    { name: "Manggis", image: "assets/manggis.png" },
    { name: "Nangka", image: "assets/nangka.png" },
    { name: "Rambutan", image: "assets/rambutan.png" },
    { name: "Salak", image: "assets/salak.png" },
    { name: "Sirsak", image: "assets/sirsak.png" },
    { name: "Alpukat", image: "assets/alpukat.png" },
    { name: "Bluberi", image: "assets/bluberi.png" },
    { name: "Kiwi", image: "assets/kiwi.png" },
    { name: "Persik", image: "assets/persik.png" },
    { name: "Ceri", image: "assets/ceri.png" },
    { name: "Lemon", image: "assets/lemon.png" },
    { name: "Pir", image: "assets/pir.png" },
    { name: "Sawo", image: "assets/sawo.png" },
    { name: "Bengkuang", image: "assets/bengkuang.png" }
];

const fruitsLevel3 = [
    { name: "Buah Naga", image: "assets/buah_naga.png" },
    { name: "Goldenberry", image: "assets/goldenberry.png" },
    { name: "Kedondong", image: "assets/kedondong.png" },
    { name: "Leci", image: "assets/leci.png" },
    { name: "Markisa", image: "assets/markisa.png" },
    { name: "Delima", image: "assets/pomegranate.png" },
    { name: "Matoa", image: "assets/matoa.png" },
    { name: "Melon Tanduk", image: "assets/kiwano.png" },
    { name: "Tangan Buddha", image: "assets/tangan_buddha.png" },
    { name: "Cempedak", image: "assets/cempedak.png" },
    { name: "Buah Merah", image: "assets/buah_merah.png" }
];

const allFruits = [...fruitsLevel1, ...fruitsLevel2, ...fruitsLevel3];

let currentFruit = {};
let score = 0;
let currentLevel = 1;
let isAnimating = false;

const fruitImage = document.getElementById('fruit-image');
const optionsContainer = document.getElementById('options-container');
const scoreElement = document.getElementById('score');
const levelElement = document.getElementById('level');
const feedbackOverlay = document.getElementById('feedback-overlay');
const feedbackIcon = document.getElementById('feedback-icon');

function initGame() {
    score = 0;
    currentLevel = 1;
    scoreElement.textContent = score;
    levelElement.textContent = currentLevel;
    nextRound();
}

function nextRound() {
    isAnimating = false;
    feedbackOverlay.classList.add('hidden');
    fruitImage.classList.remove('fade-out');
    fruitImage.classList.add('fade-in');
    
    // Update Level based on score
    if (score >= 150) {
        currentLevel = 3;
    } else if (score >= 70) {
        currentLevel = 2;
    } else {
        currentLevel = 1;
    }
    levelElement.textContent = currentLevel;

    // Determine current fruit pool
    let currentPool = fruitsLevel1;
    if (currentLevel === 3) {
        // Level 3 focuses on rare fruits, mixed with some uncommon ones
        currentPool = [...fruitsLevel2, ...fruitsLevel3, ...fruitsLevel3]; // Double weight for level 3
    } else if (currentLevel === 2) {
        // Level 2 focuses on uncommon fruits, mixed with common ones
        currentPool = [...fruitsLevel1, ...fruitsLevel2, ...fruitsLevel2]; // Double weight for level 2
    }
    
    // Pick a random fruit from the weighted pool
    const randomIndex = Math.floor(Math.random() * currentPool.length);
    currentFruit = currentPool[randomIndex];
    
    // Setup image
    fruitImage.src = currentFruit.image;
    
    // Generate options
    const options = generateOptions(currentFruit.name);
    
    // Render buttons
    optionsContainer.innerHTML = '';
    options.forEach(option => {
        const btn = document.createElement('button');
        btn.classList.add('option-btn');
        btn.textContent = option;
        btn.addEventListener('click', () => handleOptionClick(option, btn));
        optionsContainer.appendChild(btn);
    });
}

function generateOptions(correctAnswer) {
    const options = new Set([correctAnswer]);
    while (options.size < 4) {
        // Options can come from anywhere to confuse the player, 
        // but let's make it more challenging by sometimes picking from the same difficulty
        let poolForOptions = allFruits;
        if (currentLevel === 3 && Math.random() > 0.5) poolForOptions = fruitsLevel3;
        
        const randomFruit = poolForOptions[Math.floor(Math.random() * poolForOptions.length)].name;
        options.add(randomFruit);
    }
    // Shuffle options
    return Array.from(options).sort(() => Math.random() - 0.5);
}

function handleOptionClick(selectedOption, buttonElement) {
    if (isAnimating) return;
    isAnimating = true;

    const isCorrect = selectedOption === currentFruit.name;
    
    // Visual feedback on button
    if (isCorrect) {
        buttonElement.classList.add('correct');
        score += 10;
        scoreElement.textContent = score;
        showFeedback('✅');
    } else {
        buttonElement.classList.add('wrong');
        showFeedback('❌');
        // Show correct answer
        Array.from(optionsContainer.children).forEach(btn => {
            if (btn.textContent === currentFruit.name) {
                btn.classList.add('correct');
            }
        });
    }

    // Wait and go to next round
    setTimeout(() => {
        fruitImage.classList.remove('fade-in');
        fruitImage.classList.add('fade-out');
        setTimeout(nextRound, 500);
    }, 1500);
}

function showFeedback(icon) {
    feedbackIcon.textContent = icon;
    feedbackOverlay.classList.remove('hidden');
}

// --- View Navigation & Menu Logic ---
let selectedClass = 1;
let selectedSubjectStr = '';

const menuView = document.getElementById('menu-view');
const subjectView = document.getElementById('subject-view');
const modeView = document.getElementById('mode-view');
const gameView = document.getElementById('game-view');
const mathView = document.getElementById('math-view');
const englishView = document.getElementById('english-view');
const learnView = document.getElementById('learn-view');

const selectedClassDisplay = document.getElementById('selected-class-display');
const selectedSubjectDisplay = document.getElementById('selected-subject-display');
const learnClassDisplay = document.getElementById('learn-class-display');
const learnContentText = document.getElementById('learn-content-text');

function openSubjectMenu(classNumber) {
    selectedClass = classNumber;
    selectedClassDisplay.textContent = classNumber;
    menuView.classList.add('hidden');
    subjectView.classList.remove('hidden');
}

function selectSubject(subject) {
    selectedSubjectStr = subject;
    subjectView.classList.add('hidden');
    modeView.classList.remove('hidden');
    if (subject === 'math') {
        selectedSubjectDisplay.textContent = 'Matematika';
    } else if (subject === 'english') {
        selectedSubjectDisplay.textContent = 'Bahasa Inggris';
    }
}

function startSubject(subject) {
    if (subject === 'fruit') {
        subjectView.classList.add('hidden');
        gameView.classList.remove('hidden');
        initGame();
    }
}

function startMode(mode) {
    modeView.classList.add('hidden');
    if (mode === 'learn') {
        learnView.classList.remove('hidden');
        learnClassDisplay.textContent = selectedClass;
        if (selectedSubjectStr === 'math') {
            learnContentText.innerHTML = mathExplanations[selectedClass];
        } else if (selectedSubjectStr === 'english') {
            learnContentText.innerHTML = englishExplanations[selectedClass];
        }
    } else if (mode === 'test') {
        if (selectedSubjectStr === 'math') {
            mathView.classList.remove('hidden');
            initMathGame();
        } else if (selectedSubjectStr === 'english') {
            englishView.classList.remove('hidden');
            initEnglishGame();
        }
    }
}

function showMenu() {
    gameView.classList.add('hidden');
    mathView.classList.add('hidden');
    englishView.classList.add('hidden');
    learnView.classList.add('hidden');
    subjectView.classList.add('hidden');
    modeView.classList.add('hidden');
    menuView.classList.remove('hidden');
}

function showSubjectMenu() {
    gameView.classList.add('hidden');
    mathView.classList.add('hidden');
    englishView.classList.add('hidden');
    learnView.classList.add('hidden');
    modeView.classList.add('hidden');
    subjectView.classList.remove('hidden');
}

function showModeMenu() {
    gameView.classList.add('hidden');
    mathView.classList.add('hidden');
    englishView.classList.add('hidden');
    learnView.classList.add('hidden');
    modeView.classList.remove('hidden');
}

const mathExplanations = {
    1: `<h2>Matematika Kelas 1: Penjumlahan & Pengurangan</h2>
        <p>Halo teman-teman! Di kelas 1, kita belajar cara menghitung benda-benda di sekitar kita.</p>
        <h3>1. Penjumlahan (Menambah)</h3>
        <p>Penjumlahan berarti menggabungkan dua kelompok benda menjadi satu kelompok yang lebih besar. Tandanya adalah <strong>+</strong>.</p>
        <div class="example-box">
            <p><strong>Contoh:</strong><br>Kamu punya 3 buah apel.<br>Lalu Ibumu memberimu 2 apel lagi.<br>Berapa apelmu sekarang?<br>Jawab: 3 + 2 = 5 apel!</p>
        </div>
        <h3>2. Pengurangan (Mengurangi)</h3>
        <p>Pengurangan berarti membuang atau mengambil sebagian benda. Tandanya adalah <strong>-</strong>.</p>
        <div class="example-box">
            <p><strong>Contoh:</strong><br>Kamu punya 5 permen.<br>Lalu kamu memakan 2 permen.<br>Berapa permenmu yang tersisa?<br>Jawab: 5 - 2 = 3 permen!</p>
        </div>`,
    2: `<h2>Matematika Kelas 2: Hitung Susun & Awal Perkalian</h2>
        <p>Di kelas 2, angkanya menjadi lebih besar, bisa sampai 100! Kita akan belajar cara berhitung yang lebih cepat.</p>
        <h3>1. Hitung Bersusun</h3>
        <p>Jika angkanya besar, gunakan cara bersusun ke bawah!</p>
        <ul>
            <li>Sejajarkan nilai <strong>Satuan</strong> dengan Satuan, dan <strong>Puluhan</strong> dengan Puluhan.</li>
            <li>Hitung mulai dari baris paling kanan (satuan) terlebih dahulu!</li>
        </ul>
        <h3>2. Mengenal Perkalian</h3>
        <p>Perkalian adalah <strong>penjumlahan yang diulang-ulang</strong>. Tandanya adalah <strong>×</strong>.</p>
        <div class="example-box">
            <p><strong>Contoh:</strong><br>Ada 3 piring. Di setiap piring ada 2 kue.<br>Total kue = 2 + 2 + 2 = 6 kue.<br>Dalam perkalian ditulis: <strong>3 × 2 = 6</strong> (Tiga kali duanya).</p>
        </div>`,
    3: `<h2>Matematika Kelas 3: Perkalian Lanjut & Pembagian</h2>
        <p>Di kelas 3, kamu harus mulai menghafal perkalian, dan mengenal kebalikannya yaitu pembagian.</p>
        <h3>1. Perkalian</h3>
        <p>Perkalian bisa dibalik posisinya dan hasilnya tetap sama. Contoh: 4 × 3 sama dengan 3 × 4, yaitu 12.</p>
        <h3>2. Pembagian</h3>
        <p>Pembagian berarti membagi benda sama rata. Tandanya adalah <strong>÷</strong>. Pembagian juga bisa disebut pengurangan berulang sampai habis.</p>
        <div class="example-box">
            <p><strong>Contoh:</strong><br>Ibu punya 10 permen dan ingin dibagikan kepada 2 anak sama rata.<br>Berapa permen yang didapat setiap anak?<br>Jawab: 10 ÷ 2 = 5 permen.</p>
            <p><strong>Tips:</strong> Pembagian adalah kebalikan dari perkalian. Karena 5 × 2 = 10, maka 10 ÷ 2 = 5!</p>
        </div>`,
    4: `<h2>Matematika Kelas 4: Operasi Campuran (KABATAKU)</h2>
        <p>Di kelas 4, soal matematika akan digabung! Ada rumus <strong>KABATAKU</strong> (Kali, Bagi, Tambah, Kurang)!</p>
        <h3>Aturan Operasi Hitung Campuran</h3>
        <ol>
            <li><strong>Perkalian (×) dan Pembagian (÷)</strong> lebih kuat daripada penjumlahan dan pengurangan. Jadi kerjakan kali/bagi terlebih dahulu!</li>
            <li><strong>Penjumlahan (+) dan Pengurangan (-)</strong> dikerjakan belakangan.</li>
            <li>Jika ada tanda kurung <strong>( )</strong>, maka hitung yang di dalam kurung Paling Pertama!</li>
        </ol>
        <div class="example-box">
            <p><strong>Contoh:</strong> 5 + 3 × 2 = ?<br><em>Kerjakan perkalian dulu: 3 × 2 = 6. Lalu ditambah 5. Hasilnya 11!</em></p>
        </div>`,
    5: `<h2>Matematika Kelas 5: Desimal, Geometri & Aljabar Dasar</h2>
        <h3>1. Pecahan Desimal</h3>
        <p>Desimal menggunakan koma. Contoh: 1.5. Saat menjumlahkan bersusun, pastikan tanda komanya <strong>sejajar lurus</strong>!</p>
        <h3>2. Geometri (Bangun Datar)</h3>
        <ul>
            <li><strong>Persegi:</strong> Luas = Sisi × Sisi (s × s).</li>
            <li><strong>Persegi Panjang:</strong> Luas = Panjang × Lebar (p × l).</li>
        </ul>
        <h3>3. Aljabar Dasar (Mencari Variabel)</h3>
        <p>Huruf <em>x</em> sering digunakan sebagai angka rahasia yang harus dicari!<br>
        Contoh: x + 5 = 12. Angka berapa yang kalau ditambah 5 hasilnya 12? Jawabannya 7! Jadi x = 7.</p>`,
    6: `<h2>Matematika Kelas 6: Geometri Ruang & Persamaan Linear</h2>
        <h3>1. Persamaan Linear</h3>
        <p>Variabel (huruf) bisa menempel pada angka. Misalnya <strong>3x</strong> itu artinya <strong>3 dikali x</strong>.</p>
        <div class="example-box">
            <p><strong>Contoh:</strong> 2x + 4 = 14. Berapakah x?<br>
            Langkah 1: Pindahkan 4 ke kanan (menjadi kurang). 2x = 14 - 4. Jadi 2x = 10.<br>
            Langkah 2: Karena 2 dikali x = 10, maka x = 10 ÷ 2. Hasilnya x = 5.</p>
        </div>
        <h3>2. Geometri Lanjut</h3>
        <ul>
            <li><strong>Segitiga:</strong> Rumus Luas = (Alas × Tinggi) ÷ 2.</li>
            <li><strong>Kubus (3D):</strong> Rumus Volume = rusuk × rusuk × rusuk (s³).</li>
        </ul>
        <h3>3. Perkalian Desimal</h3>
        <p>Saat mengalikan desimal, kalikan angkanya seperti biasa tanpa koma. Lalu hitung total jumlah angka di belakang koma pada soal, dan taruh komanya di hasil akhir sebanyak hitungan itu.</p>`
};

function openSubjectMenu(classNumber) {
    selectedClass = classNumber;
    selectedClassDisplay.textContent = classNumber;
    menuView.classList.add('hidden');
    subjectView.classList.remove('hidden');
}

function showMenu() {
    gameView.classList.add('hidden');
    mathView.classList.add('hidden');
    learnView.classList.add('hidden');
    subjectView.classList.add('hidden');
    menuView.classList.remove('hidden');
}

function showSubjectMenu() {
    gameView.classList.add('hidden');
    mathView.classList.add('hidden');
    learnView.classList.add('hidden');
    subjectView.classList.remove('hidden');
}

function startSubject(subject) {
    subjectView.classList.add('hidden');
    learnView.classList.add('hidden');
    if (subject === 'fruit') {
        gameView.classList.remove('hidden');
        initGame();
    } else if (subject === 'math') {
        mathView.classList.remove('hidden');
        initMathGame();
    } else if (subject === 'learn_math') {
        learnView.classList.remove('hidden');
        learnClassDisplay.textContent = selectedClass;
        learnContentText.innerHTML = mathExplanations[selectedClass];
    }
}

// --- Math Module Logic ---
let mathScore = 0;
let currentMathQuestion = {};
let mathAttempts = 0;

const mathClassEl = document.getElementById('math-class');
const mathScoreEl = document.getElementById('math-score');
const mathQuestionEl = document.getElementById('math-question-text');
const mathAnswerInput = document.getElementById('math-answer-input');
const mathFeedback = document.getElementById('math-feedback');
const mathFeedbackText = document.getElementById('math-feedback-text');
const clueBtn = document.getElementById('clue-btn');
const clueBox = document.getElementById('clue-box');
const clueText = document.getElementById('clue-text');

function initMathGame() {
    mathScore = 0;
    mathClassEl.textContent = selectedClass;
    mathScoreEl.textContent = mathScore;
    nextMathQuestion();
}

function generateMathQuestion(level) {
    let q = "";
    let a = 0;
    let clue = "";
    
    // RNG helpers
    const rnd = (min, max) => Math.floor(Math.random() * (max - min + 1)) + min;
    
    if (level === 1) {
        // Kelas 1: Penjumlahan & Pengurangan dasar (1-20)
        let isAdd = Math.random() > 0.5;
        if (isAdd) {
            let num1 = rnd(1, 10);
            let num2 = rnd(1, 10);
            q = `${num1} + ${num2} = ?`;
            a = num1 + num2;
            clue = `Bayangkan kamu punya ${num1} apel, lalu diberi ${num2} apel lagi.`;
        } else {
            let num1 = rnd(10, 20);
            let num2 = rnd(1, 9);
            q = `${num1} - ${num2} = ?`;
            a = num1 - num2;
            clue = `Bayangkan kamu punya ${num1} permen, lalu dimakan ${num2}. Sisa berapa?`;
        }
    } else if (level === 2) {
        // Kelas 2: Penjumlahan 1-100, Perkalian dasar 1-5
        let type = rnd(1, 3);
        if (type === 1 || type === 2) { // Add or Subtract (more frequent)
            if (type === 1) {
                let num1 = rnd(10, 50);
                let num2 = rnd(10, 49);
                q = `${num1} + ${num2} = ?`;
                a = num1 + num2;
                clue = `Coba tambahkan puluhannya dulu (${Math.floor(num1/10)*10} + ${Math.floor(num2/10)*10}), lalu satuannya.`;
            } else {
                let num1 = rnd(50, 99);
                let num2 = rnd(10, 49);
                q = `${num1} - ${num2} = ?`;
                a = num1 - num2;
                clue = `Kurangkan puluhannya dulu, baru satuannya.`;
            }
        } else { // Multiply
            let num1 = rnd(2, 5);
            let num2 = rnd(2, 9);
            q = `${num1} × ${num2} = ?`;
            a = num1 * num2;
            clue = `Perkalian adalah penjumlahan berulang. Jumlahkan angka ${num2} sebanyak ${num1} kali.`;
        }
    } else if (level === 3) {
        // Kelas 3: Perkalian 1-10, Pembagian dasar
        if (Math.random() > 0.5) {
            let num1 = rnd(4, 9);
            let num2 = rnd(4, 9);
            q = `${num1} × ${num2} = ?`;
            a = num1 * num2;
            clue = `Gunakan jarimatika atau ingat-ingat tabel perkalianmu.`;
        } else {
            let num2 = rnd(2, 9);
            let ans = rnd(3, 9);
            let num1 = num2 * ans;
            q = `${num1} ÷ ${num2} = ?`;
            a = ans;
            clue = `Coba pikirkan, angka berapa yang jika dikali ${num2} hasilnya ${num1}?`;
        }
    } else if (level === 4) {
        // Kelas 4: Operasi campuran, kelipatan
        let type = rnd(1, 2);
        if (type === 1) {
            let num1 = rnd(20, 50);
            let num2 = rnd(5, 10);
            let num3 = rnd(2, 5);
            q = `${num1} + ${num2} × ${num3} = ?`;
            a = num1 + (num2 * num3);
            clue = `Ingat aturan operasi hitung! Perkalian (×) harus dikerjakan lebih dulu sebelum penjumlahan (+).`;
        } else {
            let num1 = rnd(100, 300);
            let num2 = rnd(50, 99);
            q = `${num1} - ${num2} = ?`;
            a = num1 - num2;
            clue = `Lakukan pengurangan bersusun ke bawah.`;
        }
    } else if (level === 5) {
        // Kelas 5: Decimals, Basic Geometry, Simple Algebra
        let type = rnd(1, 3);
        if (type === 1) { // Decimals
            let num1 = rnd(1, 99) / 10; // e.g. 1.2 to 9.9
            let num2 = rnd(1, 9) / 10;  // e.g. 0.1 to 0.9
            let isAdd = Math.random() > 0.5;
            if (isAdd) {
                q = `${num1} + ${num2} = ?`;
                a = Math.round((num1 + num2) * 10) / 10;
                clue = `Susun ke bawah dan sejajarkan tanda komanya.`;
            } else {
                q = `${num1} - ${num2} = ?`;
                a = Math.round((num1 - num2) * 10) / 10;
                clue = `Susun ke bawah dan sejajarkan tanda komanya.`;
            }
        } else if (type === 2) { // Geometry
            let isRect = Math.random() > 0.5;
            if (isRect) {
                let p = rnd(5, 15);
                let l = rnd(3, 10);
                q = `Luas persegi panjang: panjang ${p} cm & lebar ${l} cm = ?`;
                a = p * l;
                clue = `Rumus luas persegi panjang adalah Panjang dikali Lebar (p × l).`;
            } else {
                let s = rnd(4, 12);
                q = `Luas persegi dengan sisi ${s} cm = ?`;
                a = s * s;
                clue = `Rumus luas persegi adalah Sisi dikali Sisi (s × s).`;
            }
        } else { // Algebra basic
            let x = rnd(2, 10);
            let c = rnd(5, 20);
            let ans = x + c;
            q = `Jika x + ${c} = ${ans}, maka x = ?`;
            a = x;
            clue = `Cari nilai x dengan cara mengurangi ${ans} dengan ${c}.`;
        }
    } else {
        // Kelas 6: Complex Algebra, Volume/Geometry, Advanced Decimals
        let type = rnd(1, 3);
        if (type === 1) { // Algebra
            let x = rnd(2, 10);
            let m = rnd(2, 5);
            let c = rnd(1, 10);
            let ans = (m * x) + c;
            q = `Jika ${m}x + ${c} = ${ans}, maka x = ?`;
            a = x;
            clue = `Pertama, kurangi ${ans} dengan ${c}. Lalu hasilnya dibagi dengan ${m}.`;
        } else if (type === 2) { // Geometry
            let isCube = Math.random() > 0.5;
            if (isCube) {
                let s = rnd(3, 8);
                q = `Volume kubus dengan rusuk ${s} cm = ?`;
                a = s * s * s;
                clue = `Rumus volume kubus adalah rusuk × rusuk × rusuk (s³).`;
            } else {
                let a_base = rnd(4, 10);
                let t = rnd(5, 12);
                q = `Luas segitiga: alas ${a_base} cm & tinggi ${t} cm = ?`;
                a = (a_base * t) / 2;
                clue = `Rumus luas segitiga adalah (Alas × Tinggi) dibagi 2.`;
            }
        } else { // Decimals
            let num1 = rnd(2, 9) / 10; // 0.2 to 0.9
            let num2 = rnd(2, 9) / 10; // 0.2 to 0.9
            q = `${num1} × ${num2} = ?`;
            a = Math.round((num1 * num2) * 100) / 100;
            clue = `Kalikan angkanya seperti biasa tanpa koma, lalu hitung ada berapa angka di belakang koma pada soal, dan taruh komanya di hasil akhir.`;
        }
    }
    
    return { question: q, answer: a, clue: clue };
}

function nextMathQuestion() {
    mathAttempts = 0;
    mathAnswerInput.value = '';
    mathAnswerInput.focus();
    mathFeedback.classList.add('hidden');
    clueBtn.classList.add('hidden');
    clueBox.classList.add('hidden');
    
    currentMathQuestion = generateMathQuestion(selectedClass);
    mathQuestionEl.textContent = currentMathQuestion.question;
}

function checkMathAnswer() {
    const userAnswer = parseFloat(mathAnswerInput.value);
    if (isNaN(userAnswer)) {
        alert("Masukkan angka terlebih dahulu!");
        return;
    }
    
    mathAttempts++;
    mathFeedback.classList.remove('hidden');
    
    if (userAnswer === currentMathQuestion.answer) {
        // Benar
        mathFeedback.style.backgroundColor = 'var(--success)';
        mathFeedback.style.borderColor = '#2E7D32';
        mathFeedbackText.textContent = "✅ Benar! Hebat sekali!";
        mathFeedbackText.style.color = 'white';
        clueBtn.classList.add('hidden');
        clueBox.classList.add('hidden');
        
        let points = Math.max(10 - (mathAttempts - 1) * 2, 2); 
        mathScore += points;
        mathScoreEl.textContent = mathScore;
        
        setTimeout(nextMathQuestion, 1500);
    } else {
        // Salah
        mathFeedback.style.backgroundColor = 'var(--error)';
        mathFeedback.style.borderColor = '#C62828';
        mathFeedbackText.textContent = "❌ Yah, jawabanmu kurang tepat. Coba lagi!";
        mathFeedbackText.style.color = 'white';
        
        // Tampilkan tombol clue setelah salah 1 kali
        if (mathAttempts >= 1) {
            clueBtn.classList.remove('hidden');
        }
    }
}

function showClue() {
    clueBox.classList.remove('hidden');
    clueText.textContent = currentMathQuestion.clue;
}

// Allow pressing Enter to submit
mathAnswerInput.addEventListener('keypress', function (e) {
    if (e.key === 'Enter') {
        checkMathAnswer();
    }
});

// --- English Module Logic ---
const englishExplanations = {
    1: `<h2>English Grade 1: Basic Grammar & Extensive Vocabulary</h2>
        <p>Halo! Mari belajar tata bahasa dasar dan banyak kata baru.</p>
        
        <h3>1. Grammar: To Be (am, is, are)</h3>
        <p>Kata hubung dasar dalam Bahasa Inggris.</p>
        <ul>
            <li><strong>I</strong> am (Saya adalah)</li>
            <li><strong>He / She / It</strong> is (Dia/Itu adalah)</li>
            <li><strong>You / We / They</strong> are (Kamu/Kita/Mereka adalah)</li>
        </ul>
        <div class="example-box">
            <p><strong>Contoh:</strong> I am a student. She is happy. They are reading.</p>
        </div>

        <h3>2. Vocabulary List (Daftar Kosakata)</h3>
        <p>Hafalkan kata-kata penting ini!</p>
        <ul>
            <li><strong>Family (Keluarga):</strong> Father (Ayah), Mother (Ibu), Brother (Saudara laki-laki), Sister (Saudara perempuan), Grandfather (Kakek), Grandmother (Nenek).</li>
            <li><strong>Colors (Warna):</strong> Red (Merah), Blue (Biru), Yellow (Kuning), Green (Hijau), Black (Hitam), White (Putih), Purple (Ungu).</li>
            <li><strong>Numbers (Angka 1-10):</strong> One, Two, Three, Four, Five, Six, Seven, Eight, Nine, Ten.</li>
            <li><strong>Action Verbs (Kata Kerja Dasar):</strong> Eat (Makan), Drink (Minum), Sleep (Tidur), Run (Lari), Jump (Lompat), Walk (Jalan), Play (Bermain), Read (Membaca).</li>
            <li><strong>Things (Benda Sekitar):</strong> Book (Buku), Pen (Pulpen), Bag (Tas), Chair (Kursi), Table (Meja), Door (Pintu), Window (Jendela).</li>
        </ul>`,

    2: `<h2>English Grade 2: Present Continuous & Vocabulary</h2>
        
        <h3>1. Grammar: Present Continuous Tense</h3>
        <p>Digunakan untuk kegiatan yang <strong>sedang terjadi saat ini</strong>.</p>
        <p><strong>Rumus:</strong> Subject + am/is/are + Verb-ing</p>
        <div class="example-box">
            <p><strong>Contoh:</strong> I am eating (Saya sedang makan). He is running (Dia sedang berlari).</p>
        </div>
        
        <h3>2. Grammar: Articles (a, an, the)</h3>
        <ul>
            <li><strong>a:</strong> Untuk benda yang berawalan huruf mati (a book).</li>
            <li><strong>an:</strong> Untuk benda berawalan huruf hidup A, I, U, E, O (an apple, an egg).</li>
        </ul>

        <h3>3. Vocabulary List (Daftar Kosakata)</h3>
        <p>Perbanyak kosakatamu dengan daftar berikut:</p>
        <ul>
            <li><strong>Animals (Hewan):</strong> Cat (Kucing), Dog (Anjing), Bird (Burung), Fish (Ikan), Elephant (Gajah), Tiger (Harimau), Monkey (Monyet), Rabbit (Kelinci), Cow (Sapi), Horse (Kuda).</li>
            <li><strong>Food & Drink (Makanan & Minuman):</strong> Rice (Nasi), Bread (Roti), Milk (Susu), Water (Air), Meat (Daging), Egg (Telur), Cheese (Keju), Cake (Kue).</li>
            <li><strong>Days (Hari):</strong> Monday (Senin), Tuesday (Selasa), Wednesday (Rabu), Thursday (Kamis), Friday (Jumat), Saturday (Sabtu), Sunday (Minggu).</li>
            <li><strong>Adjectives (Kata Sifat):</strong> Big (Besar), Small (Kecil), Fast (Cepat), Slow (Lambat), Hot (Panas), Cold (Dingin), Happy (Senang), Sad (Sedih).</li>
            <li><strong>Weather (Cuaca):</strong> Sunny (Cerah), Rainy (Hujan), Cloudy (Mendung), Windy (Berangin).</li>
        </ul>`,

    3: `<h2>English Grade 3: Simple Past & Prepositions</h2>
        
        <h3>1. Grammar: Simple Past Tense</h3>
        <p>Digunakan untuk kegiatan yang <strong>sudah berlalu/selesai</strong> di masa lampau.</p>
        <p><strong>Rumus:</strong> Subject + Verb 2</p>
        <div class="example-box">
            <p><strong>Regular Verb (+ed):</strong> Play -> Played, Watch -> Watched, Wash -> Washed.</p>
            <p><strong>Irregular Verb (Berubah):</strong> Go -> Went, Eat -> Ate, See -> Saw, Buy -> Bought.</p>
        </div>
        
        <h3>2. Grammar: Prepositions of Time & Place</h3>
        <ul>
            <li><strong>in:</strong> Bulan, Tahun, Di dalam (in August, in 2023, in the box).</li>
            <li><strong>on:</strong> Hari, Tanggal, Di atas permukaan (on Monday, on the table).</li>
            <li><strong>at:</strong> Jam pasti, Tempat spesifik (at 7 o'clock, at school).</li>
        </ul>

        <h3>3. Vocabulary List (Daftar Kosakata)</h3>
        <p>Kosakata tingkat lanjut untuk kelas 3:</p>
        <ul>
            <li><strong>Occupations (Pekerjaan):</strong> Teacher (Guru), Doctor (Dokter), Nurse (Perawat), Police (Polisi), Farmer (Petani), Pilot (Pilot), Chef (Koki), Singer (Penyanyi).</li>
            <li><strong>Places in Town (Tempat Umum):</strong> Hospital (Rumah Sakit), School (Sekolah), Bank (Bank), Market (Pasar), Library (Perpustakaan), Park (Taman), Airport (Bandara).</li>
            <li><strong>Months (Bulan):</strong> January, February, March, April, May, June, July, August, September, October, November, December.</li>
            <li><strong>Transportation (Kendaraan):</strong> Car (Mobil), Bus (Bus), Train (Kereta), Plane (Pesawat), Ship (Kapal), Bicycle (Sepeda), Motorcycle (Motor).</li>
        </ul>`,

    4: `<h2>English Grade 4: Present Perfect & Modals</h2>
        
        <h3>1. Grammar: Present Perfect Tense</h3>
        <p>Tindakan di masa lalu yang masih ada hubungannya dengan sekarang (Contoh: "Saya sudah makan").</p>
        <p><strong>Rumus:</strong> Subject + have/has + Verb 3</p>
        <div class="example-box">
            <p><strong>Contoh:</strong> I have finished my homework. She has eaten an apple.</p>
        </div>
        
        <h3>2. Grammar: Modals (can, must, should)</h3>
        <ul>
            <li><strong>Can:</strong> Bisa/Mampu (I can swim).</li>
            <li><strong>Must:</strong> Harus/Wajib (You must study).</li>
            <li><strong>Should:</strong> Sebaiknya (He should sleep early).</li>
        </ul>

        <h3>3. Vocabulary List (Daftar Kosakata)</h3>
        <p>Kosakata esensial untuk membangun kalimat kompleks:</p>
        <ul>
            <li><strong>Nature (Alam):</strong> Mountain (Gunung), River (Sungai), Ocean (Samudra), Forest (Hutan), Tree (Pohon), Flower (Bunga), Desert (Gurun), Beach (Pantai).</li>
            <li><strong>Feelings & Emotions (Perasaan):</strong> Angry (Marah), Scared (Takut), Surprised (Terkejut), Tired (Lelah), Bored (Bosan), Excited (Bersemangat), Nervous (Gugup).</li>
            <li><strong>Hobbies (Hobi):</strong> Reading (Membaca), Swimming (Berenang), Cooking (Memasak), Painting (Melukis), Dancing (Menari), Singing (Menyanyi), Gardening (Berkebun).</li>
            <li><strong>Complex Verbs (Kata Kerja Lanjut):</strong> Understand (Mengerti), Remember (Mengingat), Forget (Lupa), Decide (Memutuskan), Explain (Menjelaskan), Believe (Percaya).</li>
        </ul>`,

    5: `<h2>English Grade 5: Conditionals & Abstract Nouns</h2>
        
        <h3>1. Grammar: Conditional Sentences (If Clause)</h3>
        <p>Kalimat pengandaian (Jika..., maka...).</p>
        <ul>
            <li><strong>Type 0 (Fakta):</strong> If + Simple Present, Simple Present.<br><em>If you heat ice, it melts.</em></li>
            <li><strong>Type 1 (Mungkin terjadi):</strong> If + Simple Present, Simple Future (will).<br><em>If it rains, I will stay at home.</em></li>
        </ul>
        
        <h3>2. Grammar: Gerunds</h3>
        <p>Kata kerja (Verb) yang ditambahkan -ing sehingga fungsinya berubah menjadi kata benda (Noun).</p>
        <div class="example-box">
            <p><strong>Contoh:</strong> <em>Swimming</em> is fun. I enjoy <em>reading</em> novels.</p>
        </div>

        <h3>3. Vocabulary List (Daftar Kosakata)</h3>
        <p>Memasuki kosakata tematik dan abstrak:</p>
        <ul>
            <li><strong>Health & Body (Kesehatan & Tubuh):</strong> Head (Kepala), Hand (Tangan), Stomach (Perut), Medicine (Obat), Headache (Sakit Kepala), Fever (Demam), Dentist (Dokter Gigi), Healthy (Sehat).</li>
            <li><strong>Technology (Teknologi):</strong> Computer (Komputer), Keyboard (Papan Ketik), Screen (Layar), Internet (Internet), Password (Kata Sandi), Download (Unduh), Message (Pesan).</li>
            <li><strong>Space (Luar Angkasa):</strong> Planet (Planet), Star (Bintang), Moon (Bulan), Sun (Matahari), Galaxy (Galaksi), Astronaut (Astronot), Rocket (Roket).</li>
            <li><strong>Abstract Nouns (Kata Benda Abstrak):</strong> Friendship (Persahabatan), Courage (Keberanian), Knowledge (Pengetahuan), Freedom (Kebebasan), Success (Kesuksesan), Honesty (Kejujuran).</li>
        </ul>`,

    6: `<h2>English Grade 6: TOEFL Intro & Advanced Vocab</h2>
        
        <h3>1. Grammar: Past Perfect Tense</h3>
        <p>Kejadian yang sudah selesai <strong>sebelum</strong> kejadian lain di masa lalu.</p>
        <p><strong>Rumus:</strong> Subject + had + Verb 3</p>
        <div class="example-box">
            <p><strong>Contoh:</strong> I <em>had eaten</em> before he arrived. (Saya sudah makan sebelum dia datang).</p>
        </div>
        
        <h3>2. Grammar: Reported Speech</h3>
        <p>Menceritakan ulang ucapan orang lain. Tenses-nya mundur satu langkah ke masa lalu.</p>
        <div class="example-box">
            <p><strong>Direct:</strong> He said, "I am happy."</p>
            <p><strong>Reported:</strong> He said that he <em>was</em> happy.</p>
        </div>

        <h3>3. Vocabulary List (TOEFL Intro)</h3>
        <p>Daftar sinonim, antonim, dan kosakata akademik untuk persiapan ujian tingkat lanjut (TOEFL/IELTS):</p>
        <ul>
            <li><strong>Synonyms (Sinonim):</strong>
                <ul>
                    <li>Big = Huge, Enormous, Massive.</li>
                    <li>Fast = Quick, Rapid, Swift.</li>
                    <li>Smart = Clever, Intelligent, Brilliant.</li>
                    <li>Important = Essential, Crucial, Vital.</li>
                </ul>
            </li>
            <li><strong>Antonyms (Antonim):</strong>
                <ul>
                    <li>Abundant (Melimpah) &gt;&lt; Scarce (Langka).</li>
                    <li>Ancient (Kuno) &gt;&lt; Modern (Modern).</li>
                    <li>Create (Membuat) &gt;&lt; Destroy (Menghancurkan).</li>
                    <li>Permanent (Tetap) &gt;&lt; Temporary (Sementara).</li>
                </ul>
            </li>
            <li><strong>Academic Themes (Tema Akademik):</strong>
                <ul>
                    <li><strong>Environment:</strong> Pollution (Polusi), Recycle (Daur ulang), Conservation (Konservasi), Climate (Iklim).</li>
                    <li><strong>Society:</strong> Government (Pemerintah), Election (Pemilihan), Citizen (Warga negara), Economy (Ekonomi).</li>
                </ul>
            </li>
        </ul>`
};

let englishScore = 0;
let currentEnglishQuestion = {};
let englishAttempts = 0;

const englishClassEl = document.getElementById('english-class');
const englishScoreEl = document.getElementById('english-score');
const englishQuestionEl = document.getElementById('english-question-text');
const englishAnswerInput = document.getElementById('english-answer-input');
const englishFeedback = document.getElementById('english-feedback');
const englishFeedbackText = document.getElementById('english-feedback-text');
const englishClueBtn = document.getElementById('english-clue-btn');
const englishClueBox = document.getElementById('english-clue-box');
const englishClueText = document.getElementById('english-clue-text');

function initEnglishGame() {
    englishScore = 0;
    englishClassEl.textContent = selectedClass;
    englishScoreEl.textContent = englishScore;
    nextEnglishQuestion();
}

function generateEnglishQuestion(level) {
    const questions = {
        1: [
            { q: "I ___ a student. (am/is/are)", a: "am", clue: "Subjek 'I' selalu diikuti oleh 'am'." },
            { q: "She ___ happy. (am/is/are)", a: "is", clue: "Subjek tunggal (She/He/It) menggunakan 'is'." },
            { q: "They ___ playing. (am/is/are)", a: "are", clue: "Subjek jamak (They/We/You) menggunakan 'are'." },
            { q: "I have an ___. (apple/book)", a: "apple", clue: "'an' digunakan untuk benda yang diawali huruf vokal (a,i,u,e,o)." }
        ],
        2: [
            { q: "He is ___ (run/running) right now.", a: "running", clue: "Present Continuous menggunakan Verb-ing jika sedang terjadi." },
            { q: "This is ___ (a/an) umbrella.", a: "an", clue: "Kata 'umbrella' dimulai dengan bunyi vokal." },
            { q: "An elephant is ___ (big/bigger) than a mouse.", a: "bigger", clue: "Untuk membandingkan 2 benda, gunakan akhiran -er." }
        ],
        3: [
            { q: "Yesterday, I ___ (go/went) to the park.", a: "went", clue: "Gunakan Verb 2 (masa lampau) dari kata 'go'." },
            { q: "She ___ (play/played) soccer last week.", a: "played", clue: "Tambahkan -ed untuk kejadian yang sudah berlalu (Regular Verb)." },
            { q: "I will meet you ___ (in/on/at) Monday.", a: "on", clue: "Gunakan 'on' untuk nama Hari." },
            { q: "We have lunch ___ (in/on/at) 12 o'clock.", a: "at", clue: "Gunakan 'at' untuk Jam pasti." }
        ],
        4: [
            { q: "I have ___ (eat/ate/eaten) my breakfast.", a: "eaten", clue: "Present Perfect Tense menggunakan Verb 3." },
            { q: "She ___ (has/have) finished the homework.", a: "has", clue: "Subjek tunggal (She/He/It) menggunakan 'has'." },
            { q: "You ___ (can/must) stop at a red traffic light.", a: "must", clue: "Artinya 'Kamu WAJIB berhenti di lampu merah'." },
            { q: "A bird ___ (can/must) fly.", a: "can", clue: "Artinya 'Burung BISA/MAMPU terbang'." }
        ],
        5: [
            { q: "If it rains, I ___ (will/would) stay at home.", a: "will", clue: "Conditional Type 1 menggunakan 'will' untuk masa depan." },
            { q: "If you heat ice, it ___ (melt/melts).", a: "melts", clue: "Conditional Type 0 (Fakta) menggunakan Simple Present (Verb s/es)." },
            { q: "I like ___ (swim/swimming).", a: "swimming", clue: "Setelah kata kerja 'like', gunakan bentuk Gerund (Verb-ing)." },
            { q: "The boy ___ (who/which) is wearing a red hat is my brother.", a: "who", clue: "Gunakan 'who' untuk manusia." }
        ],
        6: [
            { q: "I had ___ (leave/left) before she arrived.", a: "left", clue: "Past Perfect Tense menggunakan had + Verb 3." },
            { q: "He said that he ___ (is/was) happy.", a: "was", clue: "Dalam Reported Speech, tenses mundur ke masa lalu (is -> was)." },
            { q: "If I ___ (am/was/were) a bird, I would fly.", a: "were", clue: "Dalam Conditional Type 2, pengandaian yang tidak nyata selalu menggunakan 'were' untuk semua subjek." },
            { q: "What is the synonym of 'Enormous'? (big/small)", a: "big", clue: "'Enormous' berarti sesuatu yang sangat besar ukurannya." }
        ]
    };
    
    let pool = questions[level];
    let rnd = Math.floor(Math.random() * pool.length);
    return pool[rnd];
}

function nextEnglishQuestion() {
    englishAttempts = 0;
    englishAnswerInput.value = '';
    englishAnswerInput.focus();
    englishFeedback.classList.add('hidden');
    englishClueBtn.classList.add('hidden');
    englishClueBox.classList.add('hidden');
    
    currentEnglishQuestion = generateEnglishQuestion(selectedClass);
    englishQuestionEl.textContent = currentEnglishQuestion.q;
}

function checkEnglishAnswer() {
    const userAnswer = englishAnswerInput.value.trim().toLowerCase();
    if (userAnswer === '') {
        alert("Ketik jawabanmu terlebih dahulu!");
        return;
    }
    
    englishAttempts++;
    englishFeedback.classList.remove('hidden');
    
    if (userAnswer === currentEnglishQuestion.a.toLowerCase()) {
        englishFeedback.style.backgroundColor = 'var(--success)';
        englishFeedback.style.borderColor = '#2E7D32';
        englishFeedbackText.textContent = "✅ Benar! Hebat sekali!";
        englishFeedbackText.style.color = 'white';
        englishClueBtn.classList.add('hidden');
        englishClueBox.classList.add('hidden');
        
        let points = Math.max(10 - (englishAttempts - 1) * 2, 2); 
        englishScore += points;
        englishScoreEl.textContent = englishScore;
        
        setTimeout(nextEnglishQuestion, 1500);
    } else {
        englishFeedback.style.backgroundColor = 'var(--error)';
        englishFeedback.style.borderColor = '#C62828';
        englishFeedbackText.textContent = "❌ Yah, jawabanmu kurang tepat. Coba lagi!";
        englishFeedbackText.style.color = 'white';
        
        if (englishAttempts >= 1) {
            englishClueBtn.classList.remove('hidden');
        }
    }
}

function showEnglishClue() {
    englishClueBox.classList.remove('hidden');
    englishClueText.textContent = currentEnglishQuestion.clue;
}

englishAnswerInput.addEventListener('keypress', function (e) {
    if (e.key === 'Enter') {
        checkEnglishAnswer();
    }
});
