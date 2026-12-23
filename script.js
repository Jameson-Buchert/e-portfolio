// Dark & Light Theme

const themeButton = document.getElementById('theme-icon');
const themeIcon = document.querySelector('i');

themeButton.addEventListener('click', () => {
  document.body.classList.toggle('dark-theme')


  themeIcon.classList.toggle('fa-moon');
  themeIcon.classList.toggle('fa-sun');

});
