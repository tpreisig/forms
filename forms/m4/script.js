const contactForm = document.getElementById('contact');
const successMessage = document.getElementById('success-message');


contactForm.addEventListener('submit', function (event) {
    event.preventDefault();
    console.log('Form submitted');
    // submission logic here
});

