// LOADER
window.addEventListener('load', function() {
    document.getElementById('loader').classList.add('hidden');
});

// HEADER SCROLL EFFECT
const header = document.getElementById('header');
window.addEventListener('scroll', function() {
    header.classList.toggle('scrolled', window.scrollY > 50);
});

// HAMBURGER MENU
const hamburger = document.getElementById('hamburger');
const nav = document.getElementById('nav');
hamburger.addEventListener('click', function() {
    nav.classList.toggle('open');
    const spans = hamburger.querySelectorAll('span');
    if (nav.classList.contains('open')) {
        spans[0].style.transform = 'rotate(45deg) translate(5px, 6px)';
        spans[1].style.opacity = '0';
        spans[2].style.transform = 'rotate(-45deg) translate(5px, -6px)';
    } else {
        spans[0].style.transform = '';
        spans[1].style.opacity = '1';
        spans[2].style.transform = '';
    }
});
nav.querySelectorAll('a').forEach(function(link) {
    link.addEventListener('click', function() {
        nav.classList.remove('open');
    });
});

// SCROLL REVEAL
function revealOnScroll() {
    document.querySelectorAll('.reveal').forEach(function(el) {
        var top = el.getBoundingClientRect().top;
        if (top < window.innerHeight - 80) {
            el.classList.add('active');
        }
    });
}
window.addEventListener('scroll', revealOnScroll);
window.addEventListener('load', revealOnScroll);

// COUNTER ANIMATION
function animateCounters() {
    document.querySelectorAll('.stat-number').forEach(function(counter) {
        var target = parseInt(counter.getAttribute('data-target'));
        if (counter.dataset.animated) return;
        var top = counter.getBoundingClientRect().top;
        if (top < window.innerHeight - 50) {
            counter.dataset.animated = 'true';
            var current = 0;
            var step = Math.max(1, Math.floor(target / 60));
            var timer = setInterval(function() {
                current += step;
                if (current >= target) {
                    current = target;
                    clearInterval(timer);
                }
                counter.textContent = current;
            }, 25);
        }
    });
}
window.addEventListener('scroll', animateCounters);
window.addEventListener('load', animateCounters);

// LIGHTBOX
function openLightbox(imgSrc) {
    var lightbox = document.getElementById('lightbox');
    var lightboxImg = document.getElementById('lightbox-img');
    lightboxImg.src = imgSrc;
    lightbox.style.display = 'flex';
    document.body.style.overflow = 'hidden';
}
function closeLightbox() {
    document.getElementById('lightbox').style.display = 'none';
    document.body.style.overflow = '';
}
document.addEventListener('keydown', function(e) {
    if (e.key === 'Escape') closeLightbox();
});

// FORM
document.addEventListener('DOMContentLoaded', function() {
    var form = document.getElementById('contactForm');
    if (form) {
        form.addEventListener('submit', function(e) {
            e.preventDefault();
            var msg = document.getElementById('formMessage');
            msg.textContent = 'Grazie per averci contattato! Ti risponderemo al piu presto.';
            msg.style.color = '#25D366';
            form.reset();
        });
    }
});

// BACK TO TOP
var backToTop = document.getElementById('backToTop');
window.addEventListener('scroll', function() {
    if (backToTop) backToTop.classList.toggle('visible', window.scrollY > 400);
});
if (backToTop) {
    backToTop.addEventListener('click', function() {
        window.scrollTo({ top: 0, behavior: 'smooth' });
    });
}

// SMOOTH SCROLL FOR ANCHOR LINKS
document.querySelectorAll('a[href^="#"]').forEach(function(anchor) {
    anchor.addEventListener('click', function(e) {
        var target = document.querySelector(this.getAttribute('href'));
        if (target) {
            e.preventDefault();
            target.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
    });
});
