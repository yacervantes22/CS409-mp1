/* Your JS here. */
// console.log('Hello World!')
const navbar = document.querySelector('.NavigationBar');
const progressBar = document.querySelector('.progress');
const sections = document.querySelectorAll('section');
const navLinks = document.querySelectorAll('.NavigationBar a');

// Navbar resize + progress
window.addEventListener('scroll', () => {
  // Navbar resize
  if (window.scrollY > 50) {
    navbar.style.padding = '5px 10px'; 
    navLinks.forEach(link => link.style.fontSize = '16px');
  } else {
    navbar.style.padding = '20px 10px';
    navLinks.forEach(link => link.style.fontSize = '20px');
  }

  // Track current section
  let current = '';
  sections.forEach(sec => {
    const sectionTop = sec.offsetTop - navbar.offsetHeight;
    if (window.scrollY >= sectionTop) {
      current = sec.getAttribute('id');
    }
  });

  // to now how to do this I used for guidance: https://www.w3schools.com/howto/howto_js_active_element.asp 
  // underline the section we are in the navigation bar
  navLinks.forEach(link => {
    link.classList.remove('active');
    if (link.getAttribute('href') === `#${current}`) {
      link.classList.add('active');
    }
  });

  // Guidance was used from: https://stackoverflow.com/questions/50323483/scrolling-progress-bar
  // Entire page scroll progress
  const scrollTop = window.scrollY;
  const docHeight = document.body.scrollHeight - window.innerHeight;
  const scrolled = (scrollTop / docHeight) * 100;
  progressBar.style.width = `${scrolled}%`;
});

// Carousel
document.querySelectorAll('.carousel').forEach(carousel => {
  let slideIndex = 0;
  const slides = carousel.querySelectorAll('.slide, .imageStart');
  const prevBtn = carousel.querySelector('.prev');
  const nextBtn = carousel.querySelector('.next');

  function showSlide(n) {
    slides.forEach(s => s.classList.remove('active'));
    slides[n].classList.add('active');
  }

  prevBtn.addEventListener('click', () => {
    slideIndex = (slideIndex - 1 + slides.length) % slides.length;
    showSlide(slideIndex);
  });

  nextBtn.addEventListener('click', () => {
    slideIndex = (slideIndex + 1) % slides.length;
    showSlide(slideIndex);
  });

  showSlide(slideIndex);
});


// guidance was used from: https://stackoverflow.com/questions/51807929/open-and-closing-modal
// Modal
const modal = document.getElementById('modal');
const openModal = document.getElementById('openModal');
const closeModal = document.querySelector('.close');

openModal.addEventListener('click', () => {
  modal.style.display = 'flex';
});

closeModal.addEventListener('click', () => {
  modal.style.display = 'none';
});

window.addEventListener('click', (e) => {
  if (e.target == modal) {
    modal.style.display = 'none';
  }
});