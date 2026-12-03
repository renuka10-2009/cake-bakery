document.querySelectorAll('[data-year]').forEach(el => el.textContent = new Date().getFullYear());
const toggle = document.querySelector('.menu-toggle');
const nav = document.querySelector('.nav');
if (toggle && nav) toggle.addEventListener('click', () => {
  const open = nav.classList.toggle('open');
  toggle.setAttribute('aria-expanded', String(open));
});
const form = document.querySelector('#contactForm');
if (form) form.addEventListener('submit', event => {
  event.preventDefault();
  const data = new FormData(form);
  const subject = encodeURIComponent('Cake Bakery enquiry - ' + data.get('occasion'));
  const body = encodeURIComponent(
    'Name: ' + data.get('name') + '\nEmail: ' + data.get('email') +
    '\nOccasion: ' + data.get('occasion') + '\n\nMessage:\n' + data.get('message')
  );
  // Replace this address with the bakery's real email before publishing.
  window.location.href = 'mailto:hello@yourbakery.com?subject=' + subject + '&body=' + body;
});
