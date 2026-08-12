/* ==============================
   INTRO ANIMATION
   ============================== */
window.addEventListener('load', () => {
    const intro = document.getElementById('intro');
    const nametag = document.getElementById('nametag');

    setTimeout(() => {
        intro.classList.add('hidden');

        // Trigger nametag animation setelah intro hilang
        setTimeout(() => {
            intro.remove();
            nametag.classList.add('animate-drop');
        }, 700);
    }, 2200);
});


/* ==============================
   THEME TOGGLE
   ============================== */
const themeToggle = document.getElementById('themeToggle');
const savedTheme = localStorage.getItem('theme') || 'light';
document.documentElement.setAttribute('data-theme', savedTheme);

themeToggle.addEventListener('click', () => {
    const current = document.documentElement.getAttribute('data-theme');
    const next = current === 'dark' ? 'light' : 'dark';
    document.documentElement.setAttribute('data-theme', next);
    localStorage.setItem('theme', next);
});


/* ==============================
   MOBILE MENU WITH OVERLAY
   ============================== */
const hamburger = document.getElementById('hamburger');
const navLinks = document.querySelector('.nav-links');

// Buat overlay element
const navOverlay = document.createElement('div');
navOverlay.className = 'nav-overlay';
document.body.appendChild(navOverlay);

hamburger.addEventListener('click', () => {
    hamburger.classList.toggle('active');
    navLinks.classList.toggle('active');
    navOverlay.classList.toggle('active');
    document.body.style.overflow = navLinks.classList.contains('active') ? 'hidden' : '';
});

// Tutup menu saat klik overlay
navOverlay.addEventListener('click', () => {
    hamburger.classList.remove('active');
    navLinks.classList.remove('active');
    navOverlay.classList.remove('active');
    document.body.style.overflow = '';
});

document.querySelectorAll('.nav-links a').forEach(link => {
    link.addEventListener('click', () => {
        hamburger.classList.remove('active');
        navLinks.classList.remove('active');
        navOverlay.classList.remove('active');
        document.body.style.overflow = '';
    });
});


/* ==============================
   ACTIVE LINK ON SCROLL
   ============================== */
const sections = document.querySelectorAll('section[id]');
const navItems = document.querySelectorAll('.nav-links a');

window.addEventListener('scroll', () => {
    let current = '';
    sections.forEach(section => {
        const top = section.offsetTop - 100;
        if (window.scrollY >= top) current = section.id;
    });
    navItems.forEach(item => {
        item.classList.remove('active');
        if (item.getAttribute('href') === `#${current}`) {
            item.classList.add('active');
        }
    });
});


/* ==============================
   DRAGGABLE NAMETAG
   ============================== */
const nametag = document.getElementById('nametag');
let isDragging = false;
let dragStartX = 0;
let dragStartY = 0;
let currentX = 0;
let currentY = 0;

// Setelah animasi drop selesai, lepas kontrol CSS animation
nametag.addEventListener('animationend', () => {
    nametag.classList.remove('animate-drop');
    nametag.style.opacity = '1';
    nametag.style.transform = 'translate(0px, 0px) rotate(0deg)';
});

function startDrag(x, y) {
    isDragging = true;
    dragStartX = x - currentX;
    dragStartY = y - currentY;
    nametag.style.transition = 'none';
    nametag.style.cursor = 'grabbing';
}

function moveDrag(x, y, event) {
    if (!isDragging) return;
    if (event) event.preventDefault();

    currentX = x - dragStartX;
    currentY = y - dragStartY;

    // Batas pergerakan
    const maxDrag = 200;
    currentX = Math.max(-maxDrag, Math.min(maxDrag, currentX));
    currentY = Math.max(-150, Math.min(maxDrag, currentY));

    // Rotasi halus mengikuti arah drag
    const rotate = currentX * 0.1;
    nametag.style.transform = `translate(${currentX}px, ${currentY}px) rotate(${rotate}deg)`;
}

function endDrag() {
    if (!isDragging) return;
    isDragging = false;
    nametag.style.cursor = 'grab';

    // Spring back ke posisi semula
    nametag.style.transition = 'transform 0.8s cubic-bezier(0.34, 1.56, 0.64, 1)';
    currentX = 0;
    currentY = 0;
    nametag.style.transform = 'translate(0px, 0px) rotate(0deg)';
}

// --- Mouse Events ---
nametag.addEventListener('mousedown', (e) => {
    e.preventDefault();
    e.stopPropagation();
    startDrag(e.clientX, e.clientY);
});

window.addEventListener('mousemove', (e) => {
    if (!isDragging) return;
    e.preventDefault();
    moveDrag(e.clientX, e.clientY, e);
});

window.addEventListener('mouseup', () => {
    if (isDragging) endDrag();
});

// --- Touch Events ---
nametag.addEventListener('touchstart', (e) => {
    e.stopPropagation();
    const t = e.touches[0];
    startDrag(t.clientX, t.clientY);
}, { passive: true });

window.addEventListener('touchmove', (e) => {
    if (!isDragging) return;
    const t = e.touches[0];
    moveDrag(t.clientX, t.clientY, e);
}, { passive: false });

window.addEventListener('touchend', () => {
    if (isDragging) endDrag();
});

// Prevent context menu saat drag
nametag.addEventListener('contextmenu', (e) => {
    if (isDragging) e.preventDefault();
});


/* ==============================
   FORM SUBMIT - EMAILJS INTEGRATION
   ============================== */
document.getElementById('contactForm').addEventListener('submit', async (e) => {
    e.preventDefault();
    const name = document.getElementById('name').value;
    const email = document.getElementById('email').value;
    const message = document.getElementById('message').value;
    const btn = e.target.querySelector('button');
    const originalText = btn.textContent;

    try {
        // Menggunakan EmailJS (gratis, tidak perlu backend)
        // Daftar di https://www.emailjs.com/ dan dapatkan:
        // - Service ID
        // - Template ID  
        // - Public Key
        
        // Untuk sekarang, fallback ke mailto jika EmailJS belum di-setup
        if (typeof emailjs !== 'undefined') {
            await emailjs.send(
                'service_nd7g8h8',      // Ganti dengan Service ID Anda
                'template_ib9e7wg',     // Ganti dengan Template ID Anda
                {
                    from_name: name,
                    from_email: email,
                    message: message,
                    to_email: 'rizkyprawiro06@gmail.com'
                },
                'ER8ifMGpVGgqp98EL'       // Ganti dengan Public Key Anda
            );
            
            btn.textContent = '✓ Pesan Terkirim!';
            btn.style.background = '#10b981';
        } else {
            // Fallback: buka email client
            const mailtoLink = `mailto:rizkyprawiro06@gmail.com?subject=Pesan dari ${encodeURIComponent(name)}&body=${encodeURIComponent(message)}%0A%0ADari: ${encodeURIComponent(name)} (${encodeURIComponent(email)})`;
            window.location.href = mailtoLink;
            
            btn.textContent = '✓ Membuka Email...';
            btn.style.background = '#10b981';
        }
        
        setTimeout(() => {
            e.target.reset();
            btn.textContent = originalText;
            btn.style.background = '';
        }, 2500);
        
    } catch (error) {
        console.error('Error sending email:', error);
        btn.textContent = '✗ Gagal Mengirim';
        btn.style.background = '#ef4444';
        setTimeout(() => {
            btn.textContent = originalText;
            btn.style.background = '';
        }, 2500);
    }
});