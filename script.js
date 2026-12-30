document.addEventListener('DOMContentLoaded', () => {
  const menuButton = document.querySelector('.menu-toggle');
  const nav = document.querySelector('.desktop-nav');

  if (menuButton && nav) {
    const closeMenu = () => {
      nav.classList.remove('nav-open');
      menuButton.setAttribute('aria-expanded', 'false');
      menuButton.setAttribute('aria-label', 'Open menu');
      menuButton.textContent = '☰';
    };

    menuButton.addEventListener('click', (event) => {
      event.preventDefault();
      const isOpen = menuButton.getAttribute('aria-expanded') === 'true';
      if (isOpen) {
        closeMenu();
      } else {
        nav.classList.add('nav-open');
        menuButton.setAttribute('aria-expanded', 'true');
        menuButton.setAttribute('aria-label', 'Close menu');
        menuButton.textContent = '×';
      }
    });

    nav.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', closeMenu);
    });

    document.addEventListener('click', (event) => {
      if (
        menuButton.getAttribute('aria-expanded') === 'true' &&
        !nav.contains(event.target) &&
        !menuButton.contains(event.target)
      ) {
        closeMenu();
      }
    });

    document.addEventListener('keydown', (event) => {
      if (event.key === 'Escape') closeMenu();
    });
  }

  const year = document.getElementById('year');
  if (year) year.textContent = new Date().getFullYear();

  const form = document.getElementById('contact-form');
  if (form) {
    form.addEventListener('submit', (event) => {
      event.preventDefault();
      const data = new FormData(form);
      const subject = encodeURIComponent('Aivanta enquiry from ' + data.get('name'));
      const body = encodeURIComponent(
        'Name: ' + data.get('name') +
        '\nEmail: ' + data.get('email') +
        '\nBusiness: ' + (data.get('business') || 'Not provided') +
        '\n\nWhat I need help with:\n' + data.get('message')
      );
      window.location.href = 'mailto:hello@aivanta.co.uk?subject=' + subject + '&body=' + body;
    });
  }
});