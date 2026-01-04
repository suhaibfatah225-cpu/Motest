document.addEventListener('DOMContentLoaded', () => {

    // --- 1. DARK MODE & NAVBAR LOGIC ---
    const themeBtn = document.getElementById('themeToggleBtn');
    const themeIcon = themeBtn ? themeBtn.querySelector('i') : null;
    const body = document.body;

    const savedTheme = localStorage.getItem('theme');
    if (savedTheme === 'dark') {
        body.classList.add('dark-mode');
        if (themeIcon) {
            themeIcon.classList.remove('fa-moon');
            themeIcon.classList.add('fa-sun');
        }
    }

    if (themeBtn) {
        themeBtn.addEventListener('click', () => {
            if (body.classList.contains('dark-mode')) {
                body.classList.remove('dark-mode');
                themeIcon.classList.remove('fa-sun');
                themeIcon.classList.add('fa-moon');
                localStorage.setItem('theme', 'light');
            } else {
                body.classList.add('dark-mode');
                themeIcon.classList.remove('fa-moon');
                themeIcon.classList.add('fa-sun');
                localStorage.setItem('theme', 'dark');
            }
        });
    }

    // --- 2. MOBILE MENU LOGIC ---
    const mobileLinks = document.querySelectorAll('.mobile-nav-link');
    const mobileMenu = document.getElementById('mobileMenu');
    if (mobileMenu) {
        mobileLinks.forEach(link => {
            link.addEventListener('click', () => {
                if (typeof bootstrap !== 'undefined') {
                    const menuInstance = bootstrap.Offcanvas.getInstance(mobileMenu);
                    if (menuInstance) menuInstance.hide();
                }
            });
        });
    }

    // --- 3. SCROLL ANIMATION ---
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('active');
            }
        });
    }, { threshold: 0.1 });
    document.querySelectorAll('.reveal').forEach(el => observer.observe(el));

});

// --- 4. CART LOGIC (Custom for Shop) ---
let cartCount = 0;
const cartBadge = document.getElementById('cartCount');