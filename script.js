// 1. Mobile Navigation Menu Toggle
const mobileMenu = document.getElementById('mobileMenu');
const navLinks = document.getElementById('navLinks');

mobileMenu.addEventListener('click', () => {
  navLinks.classList.toggle('active');
});

// Close mobile menu when a link is clicked
document.querySelectorAll('.nav-links a').forEach(link => {
  link.addEventListener('click', () => {
    navLinks.classList.remove('active');
  });
});

// 2. Interactive Order & Custom Sizing Form
const contactForm = document.getElementById('contactForm');
const feedback = document.getElementById('formFeedback');

contactForm.addEventListener('submit', function(e) {
  e.preventDefault();

  const name = document.getElementById('name').value;
  const type = document.getElementById('inquiryType').value;

  feedback.textContent = `Thank you, ${name}! Your ${type} has been logged. Our styling team will confirm on WhatsApp shortly.`;
  contactForm.reset();
});