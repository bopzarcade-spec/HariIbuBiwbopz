/* Untuk Ibu, Dari Anakmu — script.js versi animasi lengkap */
document.addEventListener('DOMContentLoaded', function () {
    'use strict';

    var reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    function random(min, max) { return min + Math.random() * (max - min); }

    /* 1. Efek latar: kelopak pembuka + ornamen lembut di seluruh halaman */
    var petalsContainer = document.getElementById('petals-container');
    var petalCount = window.innerWidth < 600 ? 20 : 30;
    for (var i = 0; i < petalCount; i++) {
        var petal = document.createElement('span');
        var size = random(11, 25);
        petal.className = 'petal';
        petal.style.width = size + 'px';
        petal.style.height = size * 1.2 + 'px';
        petal.style.left = random(0, 100) + '%';
        petal.style.setProperty('--duration', random(8, 17) + 's');
        petal.style.setProperty('--delay', (-random(0, 16)) + 's');
        petal.style.setProperty('--drift', random(-90, 100) + 'px');
        petalsContainer.appendChild(petal);
    }

    var ambient = document.createElement('div');
    ambient.className = 'ambient-layer';
    ambient.setAttribute('aria-hidden', 'true');
    document.body.insertBefore(ambient, document.body.firstChild);
    var ambientIcons = ['♡', '✦', '❀', '·'];
    for (var a = 0; a < 12; a++) {
        var symbol = document.createElement('span');
        symbol.className = 'ambient-symbol';
        symbol.textContent = ambientIcons[a % ambientIcons.length];
        symbol.style.setProperty('--left', random(2, 96) + '%');
        symbol.style.setProperty('--size', random(20, 48) + 'px');
        symbol.style.setProperty('--duration', random(22, 38) + 's');
        symbol.style.setProperty('--delay', (-random(0, 32)) + 's');
        symbol.style.setProperty('--drift', random(-90, 90) + 'px');
        ambient.appendChild(symbol);
    }

    /* 2. Progress bar scroll */
    var progressBar = document.createElement('div');
    progressBar.className = 'scroll-progress';
    document.body.appendChild(progressBar);
    var scrollTicking = false;
    function updateProgress() {
        var maxScroll = document.documentElement.scrollHeight - window.innerHeight;
        var value = maxScroll > 0 ? window.scrollY / maxScroll : 0;
        progressBar.style.transform = 'scaleX(' + Math.min(1, Math.max(0, value)) + ')';
        scrollTicking = false;
    }
    window.addEventListener('scroll', function () {
        if (!scrollTicking) {
            window.requestAnimationFrame(updateProgress);
            scrollTicking = true;
        }
    }, { passive: true });
    window.addEventListener('resize', updateProgress);
    updateProgress();

    /* 3. Scroll reveal dengan arah berbeda dan stagger */
    var revealElements = Array.prototype.slice.call(document.querySelectorAll('.reveal'));
    revealElements.forEach(function (el) {
        if (el.classList.contains('gallery-item')) {
            el.classList.add('reveal-rotate');
        } else if (el.classList.contains('thanks-card')) {
            el.classList.add('reveal-pop');
        } else if (el.classList.contains('section-title')) {
            el.classList.add('reveal-pop');
        } else if (el.id === 'envelope-wrapper') {
            el.classList.add('reveal-rotate');
        } else if (el.closest('#galeri')) {
            el.classList.add('reveal-left');
        } else if (el.closest('#terimakasih')) {
            el.classList.add('reveal-right');
        }
    });
    document.querySelectorAll('.gallery-item').forEach(function (el, index) {
        el.style.setProperty('--delay', (index * 0.16) + 's');
    });
    document.querySelectorAll('.thanks-card').forEach(function (el, index) {
        el.style.setProperty('--delay', ((index % 3) * 0.12) + 's');
    });

    function showElement(el) {
        el.classList.add('visible');
        window.setTimeout(function () { el.style.transitionDelay = '0s'; }, 1700);
    }
    if (reduceMotion || !('IntersectionObserver' in window)) {
        revealElements.forEach(showElement);
    } else {
        var revealObserver = new IntersectionObserver(function (entries, observer) {
            entries.forEach(function (entry) {
                if (entry.isIntersecting) {
                    showElement(entry.target);
                    observer.unobserve(entry.target);
                }
            });
        }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });
        revealElements.forEach(function (el) { revealObserver.observe(el); });
    }

    /* 4. Efek hati kecil ketika bagian interaktif diklik */
    function burstAt(x, y, amount) {
        if (reduceMotion) return;
        var icons = ['❤', '♡', '✦', '❀'];
        var colors = ['#e987aa', '#8e6fb8', '#f3a7c0', '#aa86cf'];
        for (var b = 0; b < amount; b++) {
            (function (n) {
                var heart = document.createElement('span');
                var angle = (Math.PI * 2 * n) / amount + random(-0.25, 0.25);
                var distance = random(45, 115);
                heart.className = 'burst-heart';
                heart.textContent = icons[n % icons.length];
                heart.style.left = x + 'px';
                heart.style.top = y + 'px';
                heart.style.color = colors[n % colors.length];
                heart.style.setProperty('--x', Math.cos(angle) * distance + 'px');
                heart.style.setProperty('--y', Math.sin(angle) * distance + 'px');
                heart.style.setProperty('--r', random(-120, 120) + 'deg');
                document.body.appendChild(heart);
                window.setTimeout(function () { heart.remove(); }, 1100);
            })(b);
        }
    }

    /* 5. Typewriter ucapan */
    var ucapanTitle = document.getElementById('ucapan-title');
    var ucapanText = document.getElementById('ucapan-text');
    var titleString = 'Selamat Hari Ibu';
    var textString = 'Hari ini adalah harimu, Bu. Terima kasih sudah menjadi cahaya yang tak pernah padam di setiap langkahku. Semua yang aku jadi hari ini, berawal dari cinta dan pengorbananmu.';
    var ucapanStarted = false;

    function typeText(el, text, speed, done) {
        var i = 0;
        el.textContent = '';
        var timer = window.setInterval(function () {
            el.textContent += text.charAt(i);
            i += 1;
            if (i >= text.length) {
                window.clearInterval(timer);
                if (done) done();
            }
        }, speed);
    }
    function startUcapan() {
        if (ucapanStarted) return;
        ucapanStarted = true;
        if (reduceMotion) {
            ucapanTitle.textContent = titleString;
            ucapanText.textContent = textString;
            ucapanText.classList.add('done');
            return;
        }
        ucapanTitle.classList.add('typing');
        typeText(ucapanTitle, titleString, 72, function () {
            window.setTimeout(function () {
                ucapanTitle.classList.remove('typing');
                typeText(ucapanText, textString, 22, function () {
                    ucapanText.classList.add('done');
                });
            }, 180);
        });
    }
    var ucapanSection = document.getElementById('ucapan');
    if ('IntersectionObserver' in window && !reduceMotion) {
        var ucapanObserver = new IntersectionObserver(function (entries, observer) {
            entries.forEach(function (entry) {
                if (entry.isIntersecting) {
                    startUcapan();
                    observer.unobserve(entry.target);
                }
            });
        }, { threshold: 0.28 });
        ucapanObserver.observe(ucapanSection);
    } else {
        startUcapan();
    }

    /* 6. Amplop beranimasi -> pop-up surat lengkap */
    var envelope = document.getElementById('envelope');
    var envelopeWrapper = document.getElementById('envelope-wrapper');
    var envelopeHint = document.getElementById('envelope-hint');
    var letter = document.getElementById('letter');
    envelopeWrapper.setAttribute('role', 'button');
    envelopeWrapper.setAttribute('tabindex', '0');
    envelopeWrapper.setAttribute('aria-label', 'Buka surat untuk Ibu');
    envelopeWrapper.setAttribute('aria-expanded', 'false');

    var letterModal = document.createElement('div');
    letterModal.className = 'letter-modal';
    letterModal.setAttribute('aria-hidden', 'true');
    letterModal.innerHTML =
        '<div class="letter-modal-backdrop"></div>' +
        '<article class="letter-paper" role="dialog" aria-modal="true" aria-label="Surat untuk Ibu">' +
            '<button class="letter-close" type="button" aria-label="Tutup surat">×</button>' +
            '<div class="letter-paper-top"><span class="letter-stamp">❤</span><span class="letter-date">Sebuah surat untuk Ibu</span></div>' +
            '<div class="letter-content">' + letter.innerHTML + '</div>' +
        '</article>';
    document.body.appendChild(letterModal);

    var envelopeBusy = false;
    var envelopeTimer = null;
    function letterModalIsActive() { return letterModal.classList.contains('active'); }
    function syncBodyLock() {
        if (letterModalIsActive() || document.querySelector('.photo-modal.active')) {
            document.body.classList.add('modal-open');
        } else {
            document.body.classList.remove('modal-open');
        }
    }
    function openLetterModal() {
        letterModal.classList.add('active');
        letterModal.setAttribute('aria-hidden', 'false');
        syncBodyLock();
        window.setTimeout(function () {
            var closeButton = letterModal.querySelector('.letter-close');
            if (closeButton) closeButton.focus();
        }, reduceMotion ? 10 : 350);
    }
    function closeLetterModal() {
        if (!letterModalIsActive()) return;
        letterModal.classList.remove('active');
        letterModal.setAttribute('aria-hidden', 'true');
        syncBodyLock();
        window.setTimeout(function () {
            envelope.classList.remove('open');
            envelopeWrapper.setAttribute('aria-expanded', 'false');
            envelopeHint.textContent = '✉ Klik untuk membuka surat';
        }, reduceMotion ? 20 : 380);
    }
    function openEnvelopeSequence() {
        if (envelopeBusy || letterModalIsActive()) return;
        envelopeBusy = true;
        envelope.classList.add('open');
        envelopeWrapper.setAttribute('aria-expanded', 'true');
        envelopeHint.textContent = '✨ Membuka surat untuk Ibu...';
        var rect = envelope.getBoundingClientRect();
        burstAt(rect.left + rect.width / 2, rect.top + rect.height * 0.4, 16);
        window.clearTimeout(envelopeTimer);
        envelopeTimer = window.setTimeout(function () {
            openLetterModal();
            envelopeBusy = false;
        }, reduceMotion ? 80 : 1050);
    }
    envelopeWrapper.addEventListener('click', openEnvelopeSequence);
    envelopeWrapper.addEventListener('keydown', function (e) {
        if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            openEnvelopeSequence();
        }
    });
    letterModal.querySelector('.letter-modal-backdrop').addEventListener('click', closeLetterModal);
    letterModal.querySelector('.letter-close').addEventListener('click', closeLetterModal);

    /* 7. Galeri: hover 3D + lightbox dengan navigasi foto */
    var galleryItems = Array.prototype.slice.call(document.querySelectorAll('.gallery-item'));
    var galleryData = galleryItems.map(function (item) {
        var img = item.querySelector('img');
        var caption = item.querySelector('figcaption');
        var tip = document.createElement('span');
        tip.className = 'photo-tip';
        tip.textContent = 'Klik untuk memperbesar ↗';
        caption.appendChild(tip);
        return { src: img.getAttribute('src'), alt: img.getAttribute('alt') || 'Kenangan bersama Ibu', caption: caption.childNodes[0].nodeValue.trim() };
    });

    var photoModal = document.createElement('div');
    photoModal.className = 'photo-modal';
    photoModal.setAttribute('aria-hidden', 'true');
    photoModal.innerHTML =
        '<div class="photo-modal-backdrop"></div>' +
        '<div class="photo-dialog" role="dialog" aria-modal="true" aria-label="Foto kenangan">' +
            '<button class="photo-close" type="button" aria-label="Tutup foto">×</button>' +
            '<img src="" alt="">' +
            '<p class="photo-caption"></p>' +
        '</div>' +
        '<button class="photo-nav photo-prev" type="button" aria-label="Foto sebelumnya">‹</button>' +
        '<button class="photo-nav photo-next" type="button" aria-label="Foto berikutnya">›</button>';
    document.body.appendChild(photoModal);

    var currentPhoto = 0;
    function renderPhoto() {
        var data = galleryData[currentPhoto];
        var image = photoModal.querySelector('.photo-dialog img');
        image.src = data.src;
        image.alt = data.alt;
        photoModal.querySelector('.photo-caption').textContent = (currentPhoto + 1) + ' / ' + galleryData.length + ' · ' + data.caption;
    }
    function openPhoto(index) {
        currentPhoto = index;
        renderPhoto();
        photoModal.classList.add('active');
        photoModal.setAttribute('aria-hidden', 'false');
        syncBodyLock();
    }
    function closePhoto() {
        photoModal.classList.remove('active');
        photoModal.setAttribute('aria-hidden', 'true');
        syncBodyLock();
    }
    function movePhoto(step) {
        currentPhoto = (currentPhoto + step + galleryData.length) % galleryData.length;
        var image = photoModal.querySelector('.photo-dialog img');
        if (!reduceMotion) {
            image.animate([{ opacity: .25, transform: 'scale(.97)' }, { opacity: 1, transform: 'scale(1)' }], { duration: 360, easing: 'ease-out' });
        }
        renderPhoto();
    }
    galleryItems.forEach(function (item, index) {
        item.addEventListener('click', function () { openPhoto(index); });
        item.addEventListener('keydown', function (e) {
            if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); openPhoto(index); }
        });
        item.setAttribute('tabindex', '0');

        if (window.matchMedia('(pointer: fine)').matches && !reduceMotion) {
            item.addEventListener('pointermove', function (e) {
                if (!item.classList.contains('visible')) return;
                var rect = item.getBoundingClientRect();
                var px = (e.clientX - rect.left) / rect.width - 0.5;
                var py = (e.clientY - rect.top) / rect.height - 0.5;
                item.style.transform = 'rotateX(' + (-py * 10) + 'deg) rotateY(' + (px * 12) + 'deg) translateY(-8px) scale(1.03)';
            });
            item.addEventListener('pointerleave', function () { item.style.transform = ''; });
        }
    });
    photoModal.querySelector('.photo-close').addEventListener('click', closePhoto);
    photoModal.querySelector('.photo-modal-backdrop').addEventListener('click', closePhoto);
    photoModal.querySelector('.photo-prev').addEventListener('click', function () { movePhoto(-1); });
    photoModal.querySelector('.photo-next').addEventListener('click', function () { movePhoto(1); });

    /* 8. Kartu terima kasih flip dengan animasi pegas + burst */
    document.querySelectorAll('.thanks-card').forEach(function (card) {
        function toggleCard() {
            card.classList.toggle('flipped');
            if (card.classList.contains('flipped')) {
                var rect = card.getBoundingClientRect();
                burstAt(rect.left + rect.width / 2, rect.top + rect.height / 2, 10);
            }
        }
        card.addEventListener('click', toggleCard);
        card.addEventListener('keydown', function (e) {
            if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                toggleCard();
            }
        });
    });

    /* 9. Bunga + hati yang terus bermekaran di penutup */
    var flowersContainer = document.getElementById('flowers-container');
    var flowerEmojis = ['🌸', '🌷', '💮', '🌺', '🌼', '💗'];
    for (var f = 0; f < 24; f++) {
        var flower = document.createElement('span');
        flower.className = 'flower';
        flower.textContent = flowerEmojis[f % flowerEmojis.length];
        flower.style.left = random(1, 97) + '%';
        flower.style.setProperty('--dur', random(7, 12) + 's');
        flower.style.setProperty('--delay', (-random(0, 12)) + 's');
        flower.style.setProperty('--drift', random(-50, 50) + 'px');
        flower.style.fontSize = random(1.25, 2.6) + 'rem';
        flowersContainer.appendChild(flower);
    }

    var penutup = document.getElementById('penutup');
    var closingCelebrated = false;
    function celebrateClosing() {
        if (closingCelebrated) return;
        closingCelebrated = true;
        var rect = penutup.getBoundingClientRect();
        window.setTimeout(function () {
            burstAt(rect.left + rect.width / 2, Math.max(120, Math.min(window.innerHeight - 120, rect.top + 260)), 24);
        }, 500);
    }
    if ('IntersectionObserver' in window) {
        var closingObserver = new IntersectionObserver(function (entries, observer) {
            entries.forEach(function (entry) {
                if (entry.isIntersecting) {
                    celebrateClosing();
                    observer.unobserve(entry.target);
                }
            });
        }, { threshold: 0.35 });
        closingObserver.observe(penutup);
    }

    /* 10. Keyboard untuk modal */
    document.addEventListener('keydown', function (e) {
        if (e.key === 'Escape') {
            closeLetterModal();
            closePhoto();
        }
        if (photoModal.classList.contains('active')) {
            if (e.key === 'ArrowRight') movePhoto(1);
            if (e.key === 'ArrowLeft') movePhoto(-1);
        }
    });

    /* 11. Musik latar */
    var musicBtn = document.getElementById('music-btn');
    var musicIcon = musicBtn.querySelector('.music-icon');
    var audio = new Audio('music/musikibu.mp3');
    audio.loop = true;
    audio.volume = 0.7;

    function musicPlayingUI(playing) {
        musicBtn.classList.toggle('playing', playing);
        musicIcon.textContent = playing ? '🎶' : '🎵';
        musicBtn.setAttribute('aria-pressed', playing ? 'true' : 'false');
    }
    audio.addEventListener('play', function () { musicPlayingUI(true); });
    audio.addEventListener('pause', function () { musicPlayingUI(false); });
    audio.addEventListener('error', function () {
        musicPlayingUI(false);
        musicBtn.title = 'Musik belum bisa dimuat — pastikan file music/musikibu.mp3 ada.';
    });
    musicBtn.addEventListener('click', function () {
        if (!audio.paused) {
            audio.pause();
        } else {
            var promise = audio.play();
            if (promise && promise.catch) {
                promise.catch(function () {
                    musicPlayingUI(false);
                    musicIcon.textContent = '🔇';
                    musicBtn.title = 'Musik tidak bisa diputar. Pastikan file music/musikibu.mp3 tersedia.';
                });
            }
        }
    });
});
