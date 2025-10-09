document.addEventListener("DOMContentLoaded", function () {
  // Load sections from external HTML files
  loadSection('sections/products.html', 'products');
  loadSection('sections/about.html', 'about');
  loadSection('sections/contact.html', 'contact');
});

window.addEventListener('scroll', function () {
  const banner = document.getElementById('shippingBanner');
  const navbar = document.getElementById('mainNavbar');

  if (window.scrollY > 50) {
    banner.style.top = '-40px';
    navbar.style.top = '0';
  } else {
    banner.style.top = '0';
    navbar.style.top = '40px';
  }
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

document.addEventListener('DOMContentLoaded', function () {
  // Handle See More/Less functionality
  document.querySelectorAll('.see-more-btn').forEach(button => {
    button.addEventListener('click', function () {
      const section = this.getAttribute('data-section');
      const hiddenProducts = document.querySelectorAll(`#${section} .hidden-product`);
      const seeMoreBtn = this;
      const seeLessBtn = document.querySelector(`.see-less-btn[data-section="${section}"]`);

      // Show hidden products with animation
      hiddenProducts.forEach((product, index) => {
        setTimeout(() => {
          product.style.display = 'block';
          product.classList.add('show', 'product-reveal');
        }, index * 100);
      });

      // Toggle buttons
      seeMoreBtn.style.display = 'none';
      seeLessBtn.style.display = 'inline-block';
    });
  });

  // Handle See Less functionality
  document.querySelectorAll('.see-less-btn').forEach(button => {
    button.addEventListener('click', function () {
      const section = this.getAttribute('data-section');
      const hiddenProducts = document.querySelectorAll(`#${section} .hidden-product`);
      const seeMoreBtn = document.querySelector(`.see-more-btn[data-section="${section}"]`);
      const seeLessBtn = this;

      // Hide products with animation
      hiddenProducts.forEach((product, index) => {
        setTimeout(() => {
          product.classList.remove('show', 'product-reveal');
          setTimeout(() => {
            product.style.display = 'none';
          }, 300);
        }, index * 50);
      });

      // Toggle buttons
      seeLessBtn.style.display = 'none';
      seeMoreBtn.style.display = 'inline-block';

      // Smooth scroll to section
      document.getElementById(section).scrollIntoView({
        behavior: 'smooth',
        block: 'start'
      });
    });
  });
});

document.getElementById('search-form').addEventListener('submit', function (e) {
  e.preventDefault();
  const searchTerm = document.getElementById('search-input').value.toLowerCase();
  const productCards = document.querySelectorAll('.product-card');

  productCards.forEach(card => {
    const productName = card.querySelector('h5').textContent.toLowerCase();
    if (productName.includes(searchTerm)) {
      card.style.display = 'block';
    } else {
      card.style.display = 'none';
    }
  });
});

const testimonialCarousel = document.querySelector('#testimonialCarousel');
if (testimonialCarousel) {
  new bootstrap.Carousel(testimonialCarousel, {
    interval: 3000,
    ride: 'carousel'
  });
}

// Close navbar when clicking outside on mobile
document.addEventListener('DOMContentLoaded', function() {
    const navbar = document.getElementById('navbarNav');
    const navbarToggler = document.querySelector('.navbar-toggler');
    const navLinks = document.querySelectorAll('.nav-link');
    
    // Close navbar when clicking any nav link
    navLinks.forEach(link => {
        link.addEventListener('click', function() {
            if (window.innerWidth <= 992) { // Only on mobile/tablet
                const bsCollapse = new bootstrap.Collapse(navbar, {
                    toggle: false
                });
                bsCollapse.hide();
            }
        });
    });
    
    // Close navbar when clicking outside
    document.addEventListener('click', function(event) {
        const isClickInsideNavbar = navbar.contains(event.target);
        const isClickOnToggler = navbarToggler.contains(event.target);
        const isNavbarOpen = navbar.classList.contains('show');
        
        if (!isClickInsideNavbar && !isClickOnToggler && isNavbarOpen && window.innerWidth <= 992) {
            const bsCollapse = new bootstrap.Collapse(navbar, {
                toggle: false
            });
            bsCollapse.hide();
        }
    });
    
    // Close navbar on scroll (optional)
    let lastScrollTop = 0;
    window.addEventListener('scroll', function() {
        if (window.innerWidth <= 992) {
            const currentScroll = window.pageYOffset || document.documentElement.scrollTop;
            
            if (currentScroll > lastScrollTop && navbar.classList.contains('show')) {
                // Scrolling down - close navbar
                const bsCollapse = new bootstrap.Collapse(navbar, {
                    toggle: false
                });
                bsCollapse.hide();
            }
            
            lastScrollTop = currentScroll <= 0 ? 0 : currentScroll;
        }
    });
});

// Existing scroll functionality for banner and navbar
window.addEventListener('scroll', function () {
    const banner = document.getElementById('shippingBanner');
    const navbar = document.getElementById('mainNavbar');

    if (window.scrollY > 50) {
        banner.style.top = '-40px';
        if (window.innerWidth > 768) {
            navbar.style.top = '0';
        }
    } else {
        banner.style.top = '0';
        if (window.innerWidth > 768) {
            navbar.style.top = '40px';
        } else if (window.innerWidth > 576) {
            navbar.style.top = '40px';
        } else {
            navbar.style.top = '45px';
        }
    }
});