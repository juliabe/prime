// Feedback visual elegante
document.querySelectorAll('.btn').forEach(btn => {
    btn.addEventListener('mousedown', () => {
        btn.style.transform = 'scale(0.96)';
    });

    btn.addEventListener('mouseup', () => {
        btn.style.transform = 'translateY(-4px)';
    });
});
const track = document.querySelector('.carousel-track');
let index = 0;

setInterval(() => {
    if (!track) return;

    index++;
    if (index > 2) index = 0;

    track.scrollTo({
        left: track.children[index].offsetLeft,
        behavior: 'smooth'
    });
}, 4000);
// ANIMAÇÃO DE ENTRADA AO ROLAR
const reveals = document.querySelectorAll('.reveal');

const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('active');
        }
    });
}, {
    threshold: 0.15
});

reveals.forEach(el => observer.observe(el));
