// Tells the style sheet that JavaScript is working
document.documentElement.classList.add('js');

// Phone menu: open and close
const menuButton = document.querySelector('.menu-btn');
const menu = document.querySelector('.menu');

function setMenu(open) {
  menu.classList.toggle('open', open);
  menuButton.setAttribute('aria-expanded', open);
  menuButton.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
}
menuButton.addEventListener('click', () => setMenu(!menu.classList.contains('open')));
menu.querySelectorAll('a').forEach(link => link.addEventListener('click', () => setMenu(false)));

// Smooth fade-in while scrolling
const items = document.querySelectorAll('.reveal');
if ('IntersectionObserver' in window) {
  const watcher = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('show');
        watcher.unobserve(entry.target);
      }
    });
  }, { threshold: 0.1 });
  items.forEach(item => watcher.observe(item));
} else {
  items.forEach(item => item.classList.add('show'));
}

// If photo.jpg is missing, hide the broken image and show the "AE" initials
const photo = document.querySelector('.portrait img');
const hidePhoto = () => { photo.style.display = 'none'; };
photo.addEventListener('error', hidePhoto);
if (photo.complete && photo.naturalWidth === 0) hidePhoto();

// Footer year updates itself
document.getElementById('year').textContent = new Date().getFullYear();
