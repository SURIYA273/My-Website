// Scroll animation
const sections = document.querySelectorAll('.section');

window.addEventListener('scroll', () => {
    sections.forEach(section => {
        const top = section.getBoundingClientRect().top;
        const trigger = window.innerHeight / 1.2;

        if (top < trigger) {
            section.classList.add('show');
        }
    });
});

// Button functions
function getStarted() {
    alert("Welcome to our website! 😊");
}

function sendMessage() {
    alert("Thank you! Your message has been sent successfully 📩");
}

function callNow() {
    alert("Calling us now... 📞 Please wait");
}
