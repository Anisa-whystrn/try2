document.addEventListener('DOMContentLoaded', () => {
    
    // --- 1. ANIMASI BUNGA JATUH (FALLING PETALS) ---
    const petalsContainer = document.getElementById('petals-container');
    const petalCount = 15; // Jumlah bunga yang jatuh (jangan terlalu banyak agar tetap elegan)

    function createPetal() {
        const petal = document.createElement('div');
        petal.classList.add('petal');
        
        // Randomize posisi awal (horizontal)
        petal.style.left = Math.random() * 100 + 'vw';
        
        // Randomize ukuran
        const size = Math.random() * 10 + 5; // Antara 5px sampai 15px
        petal.style.width = size + 'px';
        petal.style.height = size + 'px';
        
        // Randomize durasi animasi (lambat agar elegan)
        const duration = Math.random() * 5 + 8; // Antara 8s sampai 13s
        petal.style.animationDuration = duration + 's';
        
        // Randomize delay agar tidak jatuh bersamaan
        petal.style.animationDelay = Math.random() * 5 + 's';

        petalsContainer.appendChild(petal);

        // Hapus elemen setelah animasi selesai untuk menjaga performa
        setTimeout(() => {
            petal.remove();
            createPetal(); // Buat bunga baru pengganti
        }, (duration + 5) * 1000);
    }

    // Inisialisasi beberapa bunga awal
    for (let i = 0; i < petalCount; i++) {
        setTimeout(createPetal, i * 800);
    }


    // --- 2. SCROLL REVEAL ANIMATION (FADE IN SAAT SCROLL) ---
    const observerOptions = {
        root: null,
        rootMargin: '0px',
        threshold: 0.2 // Elemen muncul saat 20% terlihat
    };

    const observer = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                observer.unobserve(entry.target); // Hanya animasi sekali
            }
        });
    }, observerOptions);

    const scrollElements = document.querySelectorAll('.fade-on-scroll');
    scrollElements.forEach(el => observer.observe(el));
});