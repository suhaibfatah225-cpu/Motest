document.addEventListener('DOMContentLoaded', () => {

    // ============================================
    // 1. GLOBAL: DARK/LIGHT MODE LOGIC
    // ============================================
    const themeBtn = document.getElementById('themeToggleBtn');
    const themeIcon = themeBtn ? themeBtn.querySelector('i') : null;
    const body = document.body;

    const savedTheme = localStorage.getItem('theme');
    if (savedTheme === 'dark') {
        enableDarkMode();
    }

    if (themeBtn) {
        themeBtn.addEventListener('click', () => {
            if (body.classList.contains('dark-mode')) {
                disableDarkMode();
            } else {
                enableDarkMode();
            }
        });
    }

    function enableDarkMode() {
        body.classList.add('dark-mode');
        if (themeIcon) {
            themeIcon.classList.remove('fa-moon');
            themeIcon.classList.add('fa-sun');
        }
        localStorage.setItem('theme', 'dark');
    }

    function disableDarkMode() {
        body.classList.remove('dark-mode');
        if (themeIcon) {
            themeIcon.classList.remove('fa-sun');
            themeIcon.classList.add('fa-moon');
        }
        localStorage.setItem('theme', 'light');
    }

    // ============================================
    // 2. GLOBAL: MOBILE MENU CLOSE
    // ============================================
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

    // ============================================
    // 3. GLOBAL: SCROLL REVEAL
    // ============================================
    const observerOptions = { threshold: 0.1 };
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('active');
            }
        });
    }, observerOptions);

    document.querySelectorAll('.reveal').forEach(el => {
        observer.observe(el);
    });

    // ============================================
    // 4. CONTACT FORM SUBMISSION (Simulated)
    // ============================================
    const contactForm = document.getElementById('contactForm');
    if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault(); // Stop page reload

            const submitBtn = document.getElementById('submitBtn');
            const originalText = submitBtn.innerText;

            // 1. Change Button State
            submitBtn.innerText = 'Sending...';
            submitBtn.style.opacity = '0.7';

            // 2. Simulate Network Delay
            setTimeout(() => {
                submitBtn.innerText = 'Message Sent!';
                submitBtn.style.backgroundColor = '#198754'; // Success Green
                submitBtn.style.color = '#fff';

                // 3. Reset Form
                contactForm.reset();

                // 4. Reset Button after 3 seconds
                setTimeout(() => {
                    submitBtn.innerText = originalText;
                    submitBtn.style.backgroundColor = ''; // Revert to CSS default
                    submitBtn.style.color = '';
                    submitBtn.style.opacity = '1';
                }, 3000);
            }, 1500);
        });
    }
});
const form = document.getElementById('projectForm');
const btn = document.getElementById('formSubmitBtn');
if (form) {
    form.addEventListener('submit', (e) => {
        e.preventDefault();
        btn.innerText = 'Sending...';
        btn.style.opacity = '0.7';
        setTimeout(() => {
            btn.innerText = 'Inquiry Sent!';
            btn.style.backgroundColor = '#198754';
            btn.style.color = '#fff';
            form.reset();
            setTimeout(() => {
                btn.innerText = 'Send Inquiry';
                btn.style.backgroundColor = '';
                btn.style.color = '';
                btn.style.opacity = '1';
            }, 3000);
        }, 1500);
    });
}
// ============================================
// 9. NEWSLETTER FORM (index4.html)
// ============================================
const newsletterForm = document.getElementById('newsletterForm');
if (newsletterForm) {
    newsletterForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const btn = newsletterForm.querySelector('button');
        const originalText = btn.innerText;

        btn.innerText = 'Subscribed!';
        btn.style.backgroundColor = '#fff';
        btn.style.color = 'var(--primary-purple)';

        setTimeout(() => {
            btn.innerText = originalText;
            btn.style.backgroundColor = '';
            btn.style.color = '';
            newsletterForm.reset();
        }, 3000);
    });
}