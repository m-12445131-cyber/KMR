// Navigation Dropdown Toggle
document.addEventListener('DOMContentLoaded', function() {
    const navToggle = document.querySelector('.nav-toggle');
    const navMenu = document.getElementById('navMenu');

    if (navToggle && navMenu) {
        navToggle.addEventListener('click', function(e) {
            e.stopPropagation();
            const isExpanded = navToggle.getAttribute('aria-expanded') === 'true';
            navToggle.setAttribute('aria-expanded', (!isExpanded).toString());
            navMenu.classList.toggle('open');
        });

        document.addEventListener('click', function(e) {
            if (!navToggle.contains(e.target) && !navMenu.contains(e.target)) {
                navToggle.setAttribute('aria-expanded', 'false');
                navMenu.classList.remove('open');
            }
        });

        const navLinks = navMenu.querySelectorAll('a[href^="#"]');
        navLinks.forEach(link => {
            link.addEventListener('click', function() {
                navToggle.setAttribute('aria-expanded', 'false');
                navMenu.classList.remove('open');
            });
        });
    }
});

// Fungsi BMI Calculator
function kiraBMI(){
    const berat = parseFloat(document.getElementById('berat').value);
    const tinggiCm = parseFloat(document.getElementById('tinggi').value);
    const umur = parseInt(document.getElementById('umur').value,10);
    
    const outVal = document.getElementById('bmiValue');
    const outStatus = document.getElementById('bmiStatus');
    const outAdvice = document.getElementById('bmiAdvice');

    if(!berat || !tinggiCm || berat <= 0 || tinggiCm <= 0){
        outVal.textContent = '—';
        outStatus.textContent = 'Ralat Input';
        outStatus.className = 'pill bad';
        outAdvice.textContent = 'Sila masukkan berat (kg) dan tinggi (cm) yang sah.';
        return;
    }

    const tinggiM = tinggiCm/100;
    const bmi = +(berat / (tinggiM*tinggiM)).toFixed(2);
    outVal.textContent = bmi;

    let status = '', cls = '', advice = '';

    // Julat BMI dewasa (digunakan sebagai petunjuk umum)
    if(bmi < 18.5){
        status = 'Kurus';
        cls = 'pill warn';
        advice = 'Anda kurang berat badan. Fokuskan pada peningkatan pengambilan protein dan karbohidrat kompleks. Dapatkan nasihat doktor.';
    } else if(bmi >= 18.5 && bmi < 25){
        status = 'Normal';
        cls = 'pill ok';
        advice = 'Berada dalam julat normal. Kekalkan diet seimbang dan gaya hidup aktif.';
    } else if(bmi >= 25 && bmi < 30){
        status = 'Berat Berlebihan';
        cls = 'pill warn';
        advice = 'Berat berlebihan. Kurangkan makanan bergula/goreng, tingkatkan serat dan aktiviti fizikal.';
    } else {
        status = 'Obesiti';
        cls = 'pill bad';
        advice = 'Obesiti. Penting untuk memulakan pelan diet dan senaman di bawah pengawasan profesional kesihatan.';
    }
    
    // Peringatan untuk pengguna remaja (umur < 20)
    if(umur && umur < 20){
        advice += ' (Nota: Untuk remaja, BMI perlu dinilai menggunakan carta piawai mengikut umur & jantina; kalkulator ini hanya petunjuk awal.)';
    }

    outStatus.textContent = status;
    outStatus.className = 'pill ' + cls.split(' ')[1];
    outAdvice.textContent = advice;
}

// Fungsi Simulasi Hantar Ulasan
function submitComment() {
    const name = document.getElementById('nama-ulasan').value.trim();
    const comment = document.getElementById('ulasan').value.trim();
    const messageEl = document.getElementById('comment-message');
    
    if (name === '' || comment === '') {
        messageEl.textContent = 'Sila isi nama dan ulasan anda.';
        messageEl.style.color = 'var(--danger)';
        return;
    }
    
    // Simulasi berjaya
    messageEl.textContent = 'Terima kasih, ' + name + '! Ulasan anda telah diterima.';
    messageEl.style.color = 'var(--accent)';
    
    // Kosongkan medan borang
    document.getElementById('nama-ulasan').value = '';
    document.getElementById('ulasan').value = '';
}