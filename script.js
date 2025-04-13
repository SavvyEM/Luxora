const header = document.getElementById('header');

window.addEventListener('scroll', () => {
  if (window.scrollY > 50) header.classList.add('scrolled');
  else header.classList.remove('scrolled');
});

document.querySelector('.contact-form').addEventListener('submit', function (e) {
  e.preventDefault();

  const name = document.querySelector('input[type="text"]').value;
  const email = document.querySelector('input[type="email"]').value;
  const policyChecked = document.getElementById('policy').checked;

  if (!name || !email) {
    alert('Please fill in all required fields');
    return;
  }
  if (!policyChecked) {
    alert('Please accept the privacy policy');
    return;
  }

  alert('Form submitted successfully!');
  this.reset();
});