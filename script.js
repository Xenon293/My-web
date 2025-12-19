// ===== DOM Elements =====
const menuToggle = document.querySelector('.menu-toggle');
const navLinks = document.querySelector('.nav-links');
const rotatingText = document.querySelector('.rotating-text');
const currentYearSpan = document.getElementById('currentYear');
const contactForm = document.querySelector('.contact-form');

// ===== Mobile Menu Toggle =====
menuToggle.addEventListener('click', () => {
    navLinks.classList.toggle('active');
    // Change icon from bars to X when active
    const icon = menuToggle.querySelector('i');
    if (navLinks.classList.contains('active')) {
        icon.classList.remove('fa-bars');
        icon.classList.add('fa-times');
    } else {
        icon.classList.remove('fa-times');
        icon.classList.add('fa-bars');
    }
});

// Close menu when clicking a link
document.querySelectorAll('.nav-links a').forEach(link => {
    link.addEventListener('click', () => {
        navLinks.classList.remove('active');
        menuToggle.querySelector('i').classList.remove('fa-times');
        menuToggle.querySelector('i').classList.add('fa-bars');
    });
});

// ===== TEXT ROTATOR FIX =====
if (rotatingText) {
    // Get the words from data attribute
    const words = JSON.parse(rotatingText.getAttribute('data-words'));
    let wordIndex = 0;
    let charIndex = 0;
    let isDeleting = false;
    let typeSpeed = 100; // Typing speed in ms
    
    function typeWriter() {
        const currentWord = words[wordIndex];
        
        if (isDeleting) {
            // Delete character
            rotatingText.textContent = currentWord.substring(0, charIndex - 1);
            charIndex--;
            typeSpeed = 50; // Faster when deleting
        } else {
            // Type character
            rotatingText.textContent = currentWord.substring(0, charIndex + 1);
            charIndex++;
            typeSpeed = 100; // Normal typing speed
        }
        
        // When word is fully typed
        if (!isDeleting && charIndex === currentWord.length) {
            // Pause at the end before deleting
            isDeleting = true;
            typeSpeed = 1500; // Pause for 1.5 seconds
        } 
        // When word is fully deleted
        else if (isDeleting && charIndex === 0) {
            isDeleting = false;
            // Move to next word
            wordIndex = (wordIndex + 1) % words.length;
            typeSpeed = 500; // Pause before typing next word
        }
        
        setTimeout(typeWriter, typeSpeed);
    }
    
    // Start the typewriter effect
    setTimeout(typeWriter, 1000); // Wait 1 second before starting
}

// ===== Set Current Year in Footer =====
if (currentYearSpan) {
    currentYearSpan.textContent = new Date().getFullYear();
}

// ===== Form Submission (Basic) =====
if (contactForm) {
    contactForm.addEventListener('submit', function(event) {
        event.preventDefault(); // Prevent actual page reload
        
        // Get form values (in a real app, you would send these to a server)
        const name = this.querySelector('input[type="text"]').value;
        const email = this.querySelector('input[type="email"]').value;
        const message = this.querySelector('textarea').value;
        
        // Basic validation
        if (!name || !email || !message) {
            alert('Please fill in all fields.');
            return;
        }
        
        // Simulate form submission
        console.log('Form Submitted:', { name, email, message });
        alert(`Thanks for your message, ${name}! I'll get back to you soon. (This is a demo - no email was sent)`);
        
        // Reset the form
        this.reset();
    });
}

// ===== Smooth Scrolling for Anchor Links =====
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const targetId = this.getAttribute('href');
        if (targetId === '#') return;
        
        const targetElement = document.querySelector(targetId);
        if (targetElement) {
            window.scrollTo({
                top: targetElement.offsetTop - 80, // Offset for fixed navbar
                behavior: 'smooth'
            });
        }
    });
});

// ===== Simple Scroll Animation (Fade-in) =====
const fadeElements = document.querySelectorAll('.section, .project-card, .skill-category');

const fadeInOnScroll = () => {
    fadeElements.forEach(el => {
        const elementTop = el.getBoundingClientRect().top;
        const elementVisible = 150; // Pixels from the top of the viewport

        if (elementTop < window.innerHeight - elementVisible) {
            el.style.opacity = "1";
            el.style.transform = "translateY(0)";
        }
    });
};

// Set initial state for animation
fadeElements.forEach(el => {
    el.style.opacity = "0";
    el.style.transform = "translateY(20px)";
    el.style.transition = "opacity 0.6s ease, transform 0.6s ease";
});

// Run on load and scroll
window.addEventListener('load', fadeInOnScroll);
window.addEventListener('scroll', fadeInOnScroll);
// ===== ENHANCED FORM SECURITY =====
if (contactForm) {
    let lastSubmissionTime = 0;
    const RATE_LIMIT_MS = 30000; // 30 seconds between submissions
    
    contactForm.addEventListener('submit', function(event) {
        event.preventDefault();
        
        // Rate limiting check
        const now = Date.now();
        if (now - lastSubmissionTime < RATE_LIMIT_MS) {
            document.querySelector('.rate-limit-message').style.display = 'block';
            setTimeout(() => {
                document.querySelector('.rate-limit-message').style.display = 'none';
            }, 5000);
            return;
        }
        
        // Honeypot check (if bot fills hidden field)
        const honeypot = this.querySelector('#website').value;
        if (honeypot) {
            console.log('Bot detected via honeypot');
            // Silently fail or redirect
            return;
        }
        
        // Input sanitization
        const name = sanitizeInput(this.querySelector('input[name="name"]').value);
        const email = sanitizeInput(this.querySelector('input[name="email"]').value);
        const message = sanitizeInput(this.querySelector('textarea').value);
        
        // Validation
        if (!isValidName(name) || !isValidEmail(email) || !isValidMessage(message)) {
            alert('Please check your inputs and try again.');
            return;
        }
        
        // Disable button to prevent double submission
        const submitBtn = this.querySelector('#submit-btn');
        submitBtn.disabled = true;
        submitBtn.textContent = 'Sending...';
        
        // Simulate API call (in real app, this would go to your backend)
        simulateFormSubmission({ name, email, message })
            .then(response => {
                alert(`Thanks for your message, ${name}! I'll get back to you soon.`);
                this.reset();
                lastSubmissionTime = Date.now();
            })
            .catch(error => {
                alert('Sorry, there was an error. Please try again later.');
            })
            .finally(() => {
                submitBtn.disabled = false;
                submitBtn.textContent = 'Send Message';
            });
    });
    
    // Input sanitization function
    function sanitizeInput(input) {
        // Remove potential harmful characters
        return input
            .replace(/<[^>]*>/g, '') // Remove HTML tags
            .replace(/[<>"'`;()&]/g, '') // Remove dangerous characters
            .trim();
    }
    
    // Validation functions
    function isValidName(name) {
        return name.length >= 2 && 
               name.length <= 50 && 
               /^[a-zA-Z\s\-']+$/.test(name);
    }
    
    function isValidEmail(email) {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return emailRegex.test(email) && email.length <= 100;
    }
    
    function isValidMessage(message) {
        return message.length >= 10 && message.length <= 1000;
    }
    
    // Simulated API call
    function simulateFormSubmission(data) {
        return new Promise((resolve, reject) => {
            setTimeout(() => {
                // In reality, you'd use fetch() to send to your backend
                console.log('Form data (simulated submission):', data);
                
                // Simulate 10% chance of error
                if (Math.random() < 0.1) {
                    reject(new Error('Network error'));
                } else {
                    resolve({ success: true });
                }
            }, 1500);
        });
    }
}