
// Contact information
const CONTACT_EMAIL = 'zinnal17@outlook.com';
const FACEBOOK_URL = 'https://www.facebook.com/profile.php?id=61594101297794';

// Update copyright year
const year = document.getElementById('year');
if (year) {
  year.textContent = new Date().getFullYear();
}

// Update email link, if present
const emailText = document.getElementById('emailText');
if (emailText) {
  emailText.textContent = CONTACT_EMAIL;
  emailText.href = 'mailto:' + CONTACT_EMAIL;
}

// Update Facebook link, if present
const facebookText = document.getElementById('facebookText');
if (facebookText) {
  facebookText.href = FACEBOOK_URL;
}

// Mobile navigation
const menu = document.querySelector('.hamb');
const nav = document.getElementById('nav');

if (menu && nav) {
  menu.addEventListener('click', () => {
    nav.classList.toggle('open');
  });

  document.querySelectorAll('nav a').forEach(link => {
    link.addEventListener('click', () => {
      nav.classList.remove('open');
    });
  });
}
