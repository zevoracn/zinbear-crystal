
// =========================
// ZINBEAR SITE INTERACTIONS
// =========================


// Update copyright year

const yearElement = document.getElementById('year');

if (yearElement) {
  yearElement.textContent = new Date().getFullYear();
}


// Mobile navigation

const menuToggle = document.querySelector('.menu-toggle');

const navigation = document.getElementById('nav');

if (menuToggle && navigation) {

  menuToggle.addEventListener('click', () => {

    const isOpen = navigation.classList.toggle('open');

    menuToggle.setAttribute(
      'aria-expanded',
      String(isOpen)
    );

    menuToggle.textContent = isOpen ? '✕' : '☰';

  });


  // Close menu after clicking a navigation link

  navigation.querySelectorAll('a').forEach((link) => {

    link.addEventListener('click', () => {

      navigation.classList.remove('open');

      menuToggle.setAttribute(
        'aria-expanded',
        'false'
      );

      menuToggle.textContent = '☰';

    });

  });

}
