const themeBtn = document.getElementById('themeToggleBtn');
const themeIcon = themeBtn.querySelector('i');
const body = document.body;

// Check local storage for saved preference
const savedTheme = localStorage.getItem('theme');
if (savedTheme === 'dark') {
    enableDarkMode();
}

themeBtn.addEventListener('click', () => {
    if (body.classList.contains('dark-mode')) {
        disableDarkMode();
    } else {
        enableDarkMode();
    }
});

function enableDarkMode() {
    body.classList.add('dark-mode');
    // Change Moon to Sun
    themeIcon.classList.remove('fa-moon');
    themeIcon.classList.add('fa-sun');
    localStorage.setItem('theme', 'dark');
}

function disableDarkMode() {
    body.classList.remove('dark-mode');
    // Change Sun to Moon
    themeIcon.classList.remove('fa-sun');
    themeIcon.classList.add('fa-moon');
    localStorage.setItem('theme', 'light');
}

// ============================================
// 2. INFINITE SLIDER LOGIC
// ============================================
const track = document.getElementById('infiniteTrack');
if (track) {
    // Duplicate content for seamless loop
    const content = track.innerHTML;
    track.innerHTML = content + content;

    // Pause on hover
    track.addEventListener('mouseenter', () => {
        track.style.animationPlayState = 'paused';
    });
    track.addEventListener('mouseleave', () => {
        track.style.animationPlayState = 'running';
    });
}

// ============================================
// 3. SCROLL REVEAL LOGIC
// ============================================
const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('active');
        }
    });
}, { threshold: 0.1 });

document.querySelectorAll('.reveal').forEach(el => {
    observer.observe(el);
});

function changeStageImage(card) {
    // 1. Get the Image URL from the hovered card
    const newSrc = card.getAttribute('data-img');
    const mainImage = document.getElementById('dynamicStageImg');

    // 2. Simple fade effect logic
    mainImage.style.opacity = '0.5';

    setTimeout(() => {
        mainImage.src = newSrc;
        mainImage.style.opacity = '1';
    }, 150); // Short delay for smooth transition

    // 3. Highlight the active card
    document.querySelectorAll('.stage-card').forEach(c => c.classList.remove('active'));
    card.classList.add('active');
}

// ============================================
// AWARDS BACKGROUND LOGIC
// ============================================
const awardsBg = document.getElementById('awardsBg');
// IMPORTANT: This must match the src in your HTML line 4
const defaultBg = "./Images/Triangle.jpg";

function changeAwardBg(imageUrl) {
    if (!awardsBg) return;

    // Fade out slightly
    awardsBg.style.opacity = '0.5';

    setTimeout(() => {
        awardsBg.src = imageUrl;
        // Fade back in
        awardsBg.style.opacity = '1';
    }, 150);
}

function resetAwardBg() {
    if (!awardsBg) return;

    awardsBg.style.opacity = '0.5';
    setTimeout(() => {
        awardsBg.src = defaultBg;
        awardsBg.style.opacity = '1';
    }, 150);
}


// ============================================
// 5. THEME-AWARE 3D PARTICLE GLOBE (FULL SCRIPT)
// ============================================
const canvas = document.getElementById('globeCanvas');

if (canvas) {
    const ctx = canvas.getContext('2d');

    // Configuration
    let width, height;
    let particles = [];
    const particleCount = 60;
    const connectionDistance = 100;
    const globeRadius = 180;
    let rotationSpeed = 0.002;
    let mouseX = 0;
    let mouseY = 0;

    // Resize Canvas
    function resize() {
        // Check parent width to ensure it fits the column
        if (canvas.parentElement) {
            width = canvas.parentElement.offsetWidth;
            height = 500; // Fixed height
            canvas.width = width;
            canvas.height = height;
        }
    }
    window.addEventListener('resize', resize);
    resize();

    // Track Mouse
    document.addEventListener('mousemove', (e) => {
        const rect = canvas.getBoundingClientRect();
        mouseX = ((e.clientX - rect.left) / width) * 2 - 1;
        mouseY = ((e.clientY - rect.top) / height) * 2 - 1;
    });

    class Particle {
        constructor() {
            const theta = Math.random() * 2 * Math.PI;
            const phi = Math.acos((Math.random() * 2) - 1);

            this.x = globeRadius * Math.sin(phi) * Math.cos(theta);
            this.y = globeRadius * Math.sin(phi) * Math.sin(theta);
            this.z = globeRadius * Math.cos(phi);

            this.isSpecial = Math.random() > 0.8; // 20% are special (Lime)
            this.size = Math.random() * 2 + 1;
        }

        rotate(angleY, angleX) {
            let cosY = Math.cos(angleY);
            let sinY = Math.sin(angleY);
            let x1 = this.x * cosY - this.z * sinY;
            let z1 = this.z * cosY + this.x * sinY;

            let cosX = Math.cos(angleX);
            let sinX = Math.sin(angleX);
            let y1 = this.y * cosX - z1 * sinX;
            let z2 = z1 * cosX + this.y * sinX;

            this.x = x1;
            this.y = y1;
            this.z = z2;
        }

        draw(isDarkMode) {
            const scale = 400 / (400 + this.z);
            const x2d = (this.x * scale) + width / 2;
            const y2d = (this.y * scale) + height / 2;

            if (scale > 0) {
                // --- 1. DOT COLORS ---
                if (isDarkMode) {
                    // Dark Mode: 
                    // Special = Lime (#cddc39)
                    // Normal = Cyan Blue (#00d4ff) -> (Replaces White)
                    ctx.fillStyle = this.isSpecial ? '#cddc39' : '#00d4ff';
                } else {
                    // Light Mode:
                    // Special = Lime
                    // Normal = Brand Purple (#3b2d68)
                    ctx.fillStyle = this.isSpecial ? '#cddc39' : '#3b2d68';
                }

                ctx.globalAlpha = scale;
                ctx.beginPath();
                ctx.arc(x2d, y2d, this.size * scale, 0, Math.PI * 2);
                ctx.fill();

                // --- 2. LINE CONNECTIONS ---
                particles.forEach(p => {
                    const dx = this.x - p.x;
                    const dy = this.y - p.y;
                    const dz = this.z - p.z;
                    const dist = Math.sqrt(dx * dx + dy * dy + dz * dz);

                    if (dist < connectionDistance) {
                        const pScale = 400 / (400 + p.z);
                        const px2d = (p.x * pScale) + width / 2;
                        const py2d = (p.y * pScale) + height / 2;

                        // Line Colors
                        if (isDarkMode) {
                            // Keep lines Lime Green for branding contrast against the black background
                            ctx.strokeStyle = '#cddc39';
                        } else {
                            // Purple lines on white background
                            ctx.strokeStyle = '#3b2d68';
                        }

                        ctx.lineWidth = 0.5;
                        // Fade lines based on distance
                        ctx.globalAlpha = (1 - dist / connectionDistance) * 0.2 * scale;

                        ctx.beginPath();
                        ctx.moveTo(x2d, y2d);
                        ctx.lineTo(px2d, py2d);
                        ctx.stroke();
                    }
                });
            }
        }
    }

    // Initialize Particles
    for (let i = 0; i < particleCount; i++) {
        particles.push(new Particle());
    }

    // Animation Loop
    function animate() {
        ctx.clearRect(0, 0, width, height);

        // Check Dark Mode Class dynamically
        const isDarkMode = document.body.classList.contains('dark-mode');

        const autoRotate = rotationSpeed;
        const tiltX = mouseY * 0.05;
        const tiltY = mouseX * 0.05;

        particles.forEach(p => {
            p.rotate(autoRotate + tiltY, tiltX);
            p.draw(isDarkMode);
        });

        requestAnimationFrame(animate);
    }

    animate();
}
// 1. SELECT ALL MOBILE LINKS
const mobileLinks = document.querySelectorAll('.mobile-nav-link');
const mobileMenu = document.getElementById('mobileMenu');

// 2. ADD CLICK EVENT TO CLOSE MENU
mobileLinks.forEach(link => {
    link.addEventListener('click', () => {
        // Get the bootstrap instance of the menu
        const menuInstance = bootstrap.Offcanvas.getInstance(mobileMenu);
        // Close it
        if (menuInstance) {
            menuInstance.hide();
        }
    });
});