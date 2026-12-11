document.getElementById('year').textContent = new Date().getFullYear();
const navigation = Array.from(document.querySelectorAll('nav a'));
const sections = Array.from(document.querySelectorAll('.section-observed'));
if ('IntersectionObserver' in window) {
  const observer = new IntersectionObserver((entries) => {
    for (const entry of entries) {
      if (!entry.isIntersecting) continue;
      navigation.forEach((link) => {
        const current = link.hash === '#' + entry.target.id;
        link.classList.toggle('active', current);
        if (current) link.setAttribute('aria-current', 'location');
        else link.removeAttribute('aria-current');
      });
    }
  }, { rootMargin: '-15% 0px -55% 0px', threshold: 0 });
  sections.forEach((section) => observer.observe(section));
}
