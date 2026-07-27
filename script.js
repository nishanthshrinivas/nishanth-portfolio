document.getElementById('year').textContent = new Date().getFullYear();

const menuBtn = document.getElementById('menuBtn');
const mobileLinks = document.getElementById('mobileLinks');
menuBtn.addEventListener('click', () => {
  mobileLinks.classList.toggle('open');
});
mobileLinks.querySelectorAll('a').forEach(a => {
  a.addEventListener('click', () => mobileLinks.classList.remove('open'));
});


const navLinks = document.querySelectorAll('nav.links a');
const sections = document.querySelectorAll('main section[id]');

function setActive(id){
  navLinks.forEach(link => {
    link.classList.toggle('active', link.getAttribute('href') === '#' + id);
  });
}

navLinks.forEach(link => {
  link.addEventListener('click', () => {
    setActive(link.getAttribute('href').slice(1));
  });
});

const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting){
      setActive(entry.target.id);
    }
  });
}, { rootMargin: '-45% 0px -50% 0px' });

sections.forEach(section => observer.observe(section));
