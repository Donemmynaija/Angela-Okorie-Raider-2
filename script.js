function Donemmynaija_hidePreloader() {
    const Donemmynaija_preloader = document.getElementById('Donemmynaija_preloader');
    if (Donemmynaija_preloader) {
        Donemmynaija_preloader.classList.add('Donemmynaija_preloader_hidden');
    }
}

window.addEventListener('DOMContentLoaded', () => {
    setTimeout(Donemmynaija_hidePreloader, 2200);
});

window.addEventListener('load', () => {
    setTimeout(Donemmynaija_hidePreloader, 1200);
});

const Donemmynaija_skipBtn = document.getElementById('Donemmynaija_skipPreloader');
if (Donemmynaija_skipBtn) {
    Donemmynaija_skipBtn.addEventListener('click', Donemmynaija_hidePreloader);
}

// --- Gallery Modal Viewer ---
function Donemmynaija_openGalleryModal(Donemmynaija_src, Donemmynaija_title) {
    const Donemmynaija_modal = document.getElementById('Donemmynaija_galleryModal');
    if (!Donemmynaija_modal) return;
    document.getElementById('Donemmynaija_modalTitle').textContent = Donemmynaija_title;
    document.getElementById('Donemmynaija_modalImage').src = Donemmynaija_src;
    Donemmynaija_modal.style.display = 'flex';
}

function Donemmynaija_closeGalleryModal() {
    const Donemmynaija_modal = document.getElementById('Donemmynaija_galleryModal');
    if (Donemmynaija_modal) {
        Donemmynaija_modal.style.display = 'none';
    }
}

window.addEventListener('click', (Donemmynaija_event) => {
    const Donemmynaija_modal = document.getElementById('Donemmynaija_galleryModal');
    if (Donemmynaija_event.target === Donemmynaija_modal) {
        Donemmynaija_modal.style.display = 'none';
    }
});

// --- Rain Canvas Animation ---
const Donemmynaija_canvas = document.getElementById('Donemmynaija_rainCanvas');
if (Donemmynaija_canvas && Donemmynaija_canvas.getContext) {
    const Donemmynaija_ctx = Donemmynaija_canvas.getContext('2d');

    function Donemmynaija_resizeCanvas() {
        Donemmynaija_canvas.width = window.innerWidth;
        Donemmynaija_canvas.height = window.innerHeight;
    }
    Donemmynaija_resizeCanvas();
    window.addEventListener('resize', Donemmynaija_resizeCanvas);

    const Donemmynaija_drops = [];
    for (let Donemmynaija_i = 0; Donemmynaija_i < 55; Donemmynaija_i++) {
        Donemmynaija_drops.push({
            x: Math.random() * Donemmynaija_canvas.width,
            y: Math.random() * Donemmynaija_canvas.height,
            length: Math.random() * 80 + 40,
            speed: Math.random() * 4 + 2,
            opacity: Math.random() * 0.3 + 0.1
        });
    }

    function Donemmynaija_drawRain() {
        Donemmynaija_ctx.clearRect(0, 0, Donemmynaija_canvas.width, Donemmynaija_canvas.height);

        Donemmynaija_drops.forEach(Donemmynaija_drop => {
            const Donemmynaija_angleOffset = 25;
            const Donemmynaija_endX = Donemmynaija_drop.x - (Donemmynaija_drop.length * Math.sin(Donemmynaija_angleOffset * Math.PI / 180));
            const Donemmynaija_endY = Donemmynaija_drop.y + (Donemmynaija_drop.length * Math.cos(Donemmynaija_angleOffset * Math.PI / 180));

            const Donemmynaija_gradient = Donemmynaija_ctx.createLinearGradient(
                Donemmynaija_drop.x,
                Donemmynaija_drop.y,
                Donemmynaija_endX,
                Donemmynaija_endY
            );
            Donemmynaija_gradient.addColorStop(0, 'rgba(0, 229, 255, 0)');
            Donemmynaija_gradient.addColorStop(1, `rgba(0, 229, 255, ${Donemmynaija_drop.opacity})`);

            Donemmynaija_ctx.beginPath();
            Donemmynaija_ctx.moveTo(Donemmynaija_drop.x, Donemmynaija_drop.y);
            Donemmynaija_ctx.lineTo(Donemmynaija_endX, Donemmynaija_endY);
            Donemmynaija_ctx.strokeStyle = Donemmynaija_gradient;
            Donemmynaija_ctx.lineWidth = 1;
            Donemmynaija_ctx.stroke();

            Donemmynaija_drop.y += Donemmynaija_drop.speed;
            Donemmynaija_drop.x -= Donemmynaija_drop.speed * 0.4;

            if (Donemmynaija_drop.y > Donemmynaija_canvas.height || Donemmynaija_drop.x < 0) {
                Donemmynaija_drop.y = -100;
                Donemmynaija_drop.x = Math.random() * (Donemmynaija_canvas.width + 200);
            }
        });

        requestAnimationFrame(Donemmynaija_drawRain);
    }
    Donemmynaija_drawRain();
}

// --- Mobile Navigation ---
const Donemmynaija_navToggle = document.getElementById('Donemmynaija_navToggle');
const Donemmynaija_navLinks = document.getElementById('Donemmynaija_navLinks');

if (Donemmynaija_navToggle && Donemmynaija_navLinks) {
    const Donemmynaija_toggleIcon = Donemmynaija_navToggle.querySelector('i');
    Donemmynaija_navToggle.addEventListener('click', () => {
        Donemmynaija_navLinks.classList.toggle('Donemmynaija_active');
        if (Donemmynaija_toggleIcon) {
            Donemmynaija_toggleIcon.classList.toggle('fa-bars');
            Donemmynaija_toggleIcon.classList.toggle('fa-xmark');
        }
    });

    document.querySelectorAll('.Donemmynaija_nav_links a').forEach(Donemmynaija_link => {
        Donemmynaija_link.addEventListener('click', () => {
            Donemmynaija_navLinks.classList.remove('Donemmynaija_active');
            if (Donemmynaija_toggleIcon) {
                Donemmynaija_toggleIcon.classList.add('fa-bars');
                Donemmynaija_toggleIcon.classList.remove('fa-xmark');
            }
        });
    });
}

// --- Dynamic Copyright Year ---
const Donemmynaija_yearSpan = document.getElementById('Donemmynaija_currentYear');
if (Donemmynaija_yearSpan) {
    Donemmynaija_yearSpan.textContent = new Date().getFullYear();
}