// === Mobil Menü ===
const hamburger = document.querySelector('.hamburger');
const navMenu = document.querySelector('.nav-menu');

hamburger.addEventListener('click', () => {
    navMenu.classList.toggle('active');
    hamburger.textContent = navMenu.classList.contains('active') ? '✕' : '☰';
});

// Menü linkine tıklayınca kapat
document.querySelectorAll('.nav-menu a').forEach(link => {
    link.addEventListener('click', () => {
        navMenu.classList.remove('active');
        hamburger.textContent = '☰';
    });
});

// === Scroll Animasyonu (Intersection Observer) ===
const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry, index) => {
        if (entry.isIntersecting) {
            entry.target.style.animation = `fadeInUp 0.6s ease ${index * 0.1}s forwards`;
            entry.target.style.opacity = '1';
        }
    });
}, { threshold: 0.15 });

document.querySelectorAll('.card, .fleet-item, .stat, .about-text, .contact-info, .contact-form').forEach(el => {
    el.style.opacity = '0';
    observer.observe(el);
});

// === Navbar scroll efekti ===
const navbar = document.querySelector('.navbar');
window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
        navbar.style.boxShadow = '0 4px 30px rgba(0,0,0,0.12)';
    } else {
        navbar.style.boxShadow = '0 2px 20px rgba(0,0,0,0.08)';
    }
});

// === Form Gönderimi (Demo) ===
const form = document.querySelector('.contact-form');
form.addEventListener('submit', (e) => {
    e.preventDefault();
    const btn = form.querySelector('.btn-submit');
    const original = btn.textContent;
    btn.textContent = '✅ Gönderildi! (Demo)';
    btn.style.background = '#27ae60';
    setTimeout(() => {
        btn.textContent = original;
        btn.style.background = '';
        form.reset();
    }, 2500);
});

// === Aktif Menü İşaretleme ===
const sections = document.querySelectorAll('section[id]');
window.addEventListener('scroll', () => {
    let current = '';
    sections.forEach(section => {
        const top = section.offsetTop - 120;
        if (window.scrollY >= top) {
            current = section.getAttribute('id');
        }
    });
    document.querySelectorAll('.nav-menu a').forEach(a => {
        a.classList.remove('active');
        if (a.getAttribute('href') === '#' + current) {
            a.classList.add('active');
        }
    });
});

// Console mesajı
console.log('🚛 Hızlı Nakliyat - Demo Site');
console.log('📞 0555 123 45 67');
