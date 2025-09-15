document.addEventListener("DOMContentLoaded", function () {
  // Load sections from external HTML files
  loadSection('sections/products.html', 'products');
  loadSection('sections/about.html', 'about');
  loadSection('sections/contact.html', 'contact');
});

function loadSection(url, elementId) {
  fetch(url)
    .then(res => res.text())
    .then(data => {
      document.getElementById(elementId).innerHTML = data;
    })
    .catch(err => console.error(`Error loading ${url}:`, err));
}

document.getElementById('search-form').addEventListener('submit', function (e) {
  e.preventDefault();
  const searchTerm = document.getElementById('search-input').value.toLowerCase();
  const productCards = document.querySelectorAll('.product-card');
  const noResults = document.getElementById('no-results');
  let found = false;

  productCards.forEach(card => {
    const productName = card.querySelector('h5').textContent.toLowerCase();
    if (productName.includes(searchTerm)) {
      card.style.display = 'block';
      found = true;
    } else {
      card.style.display = 'none';
    }
  });

  noResults.style.display = found ? 'none' : 'block';
});

window.addEventListener('scroll', function () {
  const banner = document.querySelector('.shipping-banner');
  const wrapper = document.getElementById('header-wrapper');

  if (window.scrollY > 100) {
    banner.style.display = 'none';
    wrapper.style.paddingTop = '0';
  } else {
    banner.style.display = 'block';
    wrapper.style.paddingTop = '40px';
  }
});

function adjustNavbar() {
  if (window.scrollY > 50) {
    banner.style.top = '-40px';
    navbar.style.top = '0';
    navbar.classList.add('scrolled');
  } else {
    banner.style.top = '0';
    navbar.style.top = '40px';
    navbar.classList.remove('scrolled');
  }
}

