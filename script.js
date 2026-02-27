// Contact Form Submission
const form = document.querySelector('.contact-form');
const successMessage = document.getElementById('success-message');

form.addEventListener('submit', e => {
  e.preventDefault();
  fetch(form.action, {
    method: form.method,
    body: new FormData(form),
    headers: {'Accept':'application/json'}
  }).then(response => {
    if(response.ok){
      successMessage.style.display = 'block';
      form.reset();
    }else{
      alert('Oops! There was a problem submitting your form');
    }
  }).catch(()=>alert('Oops! There was a problem submitting your form'));
});

// Scroll Animations (staggered)
const observer = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if(entry.isIntersecting){
      const delay = entry.target.dataset.delay || 0;
      entry.target.style.transitionDelay = delay + 'ms';
      entry.target.style.opacity = 1;
      entry.target.style.transform = 'translateY(0)';
    }
  });
},{ threshold: 0.2 });

document.querySelectorAll('.animate, .skill').forEach(el => observer.observe(el));