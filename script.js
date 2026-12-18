
/* =========================
   ZINBEAR SITE SCRIPT
========================= */

// Update copyright year

const yearElement = document.getElementById('year');

if (yearElement) {
  yearElement.textContent = new Date().getFullYear();
}


// Mobile navigation

const menuToggle = document.getElementById('menuToggle');
const navigation = document.getElementById('nav');

if (menuToggle && navigation) {

  menuToggle.addEventListener('click', () => {

    navigation.classList.toggle('open');

    const isOpen = navigation.classList.contains('open');

    menuToggle.textContent = isOpen ? '✕' : '☰';

    menuToggle.setAttribute(
      'aria-expanded',
      String(isOpen)
    );

  });


  // Close navigation after selecting a link

  navigation.querySelectorAll('a').forEach((link) => {

    link.addEventListener('click', () => {

      navigation.classList.remove('open');

      menuToggle.textContent = '☰';

      menuToggle.setAttribute(
        'aria-expanded',
        'false'
      );

    });

  });

}
