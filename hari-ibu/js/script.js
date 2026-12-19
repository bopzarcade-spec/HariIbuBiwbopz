/* ============================================
   Untuk Ibu, Dari Anakmu — script.js (Vanilla)
   ============================================ */

document.addEventListener('DOMContentLoaded', function () {

    /* ---------- 1. Kelopak bunga berjatuhan (Opening) ---------- */
    var petalsContainer = document.getElementById('petals-container');
    var PETAL_COUNT = 18;

    for (var i = 0; i < PETAL_COUNT; i++) {
        var petal = document.createElement('span');
        petal.className = 'petal';
        var size = 12 + Math.random() * 14; // 12 - 26px
        petal.style.width = size + 'px';
        petal.style.height = size + 'px';
        petal.style.left = Math.random() * 100 + '%';
        petal.style.animationDuration = (6 + Math.random() * 8) + 's';
        petal.style.animationDelay = (Math.random() * 8) + 's';
        petalsContainer.appendChild(petal);
    }

    /* ---------- 2. Scroll reveal (semua elemen .reveal) ---------- */
    var revealObserver = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                revealObserver.unobserve(entry.target);
            }
        });
    }, { threshold: 0.15 });

    document.querySelectorAll('.reveal').forEach(function (el) {
        revealObserver.observe(el);
    });

    /* ---------- 3. Typewriter: judul ucapan & pesan ---------- */
    var ucapanTitle = document.getElementById('ucapan-title');
    var ucapanText  = document.getElementById('ucapan-text');

    function typeText(el, text, speed, done) {
        var i = 0;
        el.textContent = '';
        var timer = setInterval(function () {
            if (i < text.length) {
                el.textContent += text.charAt(i);
                i++;
            } else {
                clearInterval(timer);
                if (done) done();
            }
        }, speed);
    }

    var ucapanSection = document.getElementById('ucapan');
    var ucapanStarted = false;

    var ucapanObserver = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
            if (entry.isIntersecting && !ucapanStarted) {
                ucapanStarted = true;
                ucapanObserver.unobserve(ucapanSection);
                typeText(ucapanTitle, 'Selamat Hari Ibu', 90, function () {
                    var pesan = 'Hari ini adalah harimu, Bu. Terima kasih sudah menjadi cahaya yang tak pernah padam di setiap langkahku. Semua yang aku jadi hari ini, berawal dari cinta dan pengorbananmu.';
                    typeText(ucapanText, pesan, 28, function () {
                        ucapanText.classList.add('done');
                    });
                });
            }
        });
    }, { threshold: 0.4 });

    ucapanObserver.observe(ucapanSection);

    /* ---------- 4. Surat: klik untuk membuka ---------- */
    var envelope = document.getElementById('envelope');
    var envelopeHint = document.getElementById('envelope-hint');

    envelope.parentElement.addEventListener('click', function () {
        envelope.classList.toggle('open');
        envelopeHint.textContent = envelope.classList.contains('open')
            ? '✉ Klik lagi untuk menutup'
            : '✉ Klik untuk membuka surat';
    });

    /* ---------- 5. Kartu terima kasih: flip saat klik / Enter ---------- */
    document.querySelectorAll('.thanks-card').forEach(function (card) {
        function toggleCard() {
            card.classList.toggle('flipped');
        }
        card.addEventListener('click', toggleCard);
        card.addEventListener('keydown', function (e) {
            if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                toggleCard();
            }
        });
    });

    /* ---------- 6. Bunga bermekaran (Penutup) ---------- */
    var flowersContainer = document.getElementById('flowers-container');
    var FLOWER_EMOJIS = ['🌸', '🌷', '💮', '🌺', '🌼'];
    var FLOWER_COUNT = 14;

    for (var f = 0; f < FLOWER_COUNT; f++) {
        var flower = document.createElement('span');
        flower.className = 'flower';
        flower.textContent = FLOWER_EMOJIS[f % FLOWER_EMOJIS.length];
        flower.style.left = Math.random() * 100 + '%';
        flower.style.setProperty('--dur', (4 + Math.random() * 5) + 's');
        flower.style.setProperty('--delay', (Math.random() * 6) + 's');
        flower.style.fontSize = (1.4 + Math.random() * 1.6) + 'rem';
        flowersContainer.appendChild(flower);
    }

    /* ---------- 7. Musik latar: play / pause (tidak autoplay) ---------- */
    var musicBtn  = document.getElementById('music-btn');
    var musicIcon = musicBtn.querySelector('.music-icon');
    // Ganti dengan nama file musikmu. Default: music/musikibu.mp3
    var audio = new Audio('music/musikibu.mp3');
    audio.loop = true;
    audio.volume = 0.7;
    var isPlaying = false;

    audio.addEventListener('error', function () {
        musicIcon.textContent = '🎵';
        musicBtn.title = 'File music/musikibu.mp3 belum ada — taruh file musikmu di folder music/';
    });

    musicBtn.addEventListener('click', function () {
        if (isPlaying) {
            audio.pause();
            isPlaying = false;
            musicBtn.classList.remove('playing');
            musicIcon.textContent = '🎵';
        } else {
            var playPromise = audio.play();
            if (playPromise !== undefined) {
                playPromise.then(function () {
                    isPlaying = true;
                    musicBtn.classList.add('playing');
                    musicIcon.textContent = '🎶';
                }).catch(function () {
                    musicIcon.textContent = '🔇';
                    musicBtn.title = 'Musik tidak bisa diputar. Pastikan file music/musikibu.mp3 ada.';
                });
            }
        }
    });

});
