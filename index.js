const slides = document.querySelectorAll('.slide');

slides.forEach(slide => {
  slide.addEventListener('click', () => {
    document.querySelector('.slide.active')?.classList.remove('active');
    slide.classList.add('active');
  });
});
