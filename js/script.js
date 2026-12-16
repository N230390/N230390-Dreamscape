alert("Welcome to Dreamscape Studio!")
// Array containing all photography services

const services = [
    {
        name: "Wedding Photography",
        description: "Capturing beautiful wedding memories.",
        price: 25000,
        image: "images/wedding.jpeg",
        category: "Photography"
    },
    {
        name: "Pre-Wedding Photoshoot",
        description: "Beautiful photos before your special day.",
        price: 8000,
        image: "images/prewedding.jpeg",
        category: "Photography"
    },
    {
        name: "Birthday Photography",
        description: "Making birthday celebrations memorable.",
        price: 5000,
        image: "images/birthday.jpeg",
        category: "Photography"
    },
    {
        name: "Portrait Photography",
        description: "Creative and professional portraits.",
        price: 2000,
        image: "images/potrait.jpeg",
        category: "Photography"
    },
    {
        name: "Product Photography",
        description: "Attractive photos for your products.",
        price: 3000,
        image: "images/product.jpeg",
        category: "Photography"
    },
    {
        name: "Cinematic Videography",
        description: "Beautiful cinematic videos of special events.",
        price: 12000,
        image: "images/cinematicvideo.jpeg",
        category: "Videography"
    }
];
const serviceList = document.getElementById("service-list");
services.forEach(function(service) {
    serviceList.innerHTML += `
        <article class="service-card" data-aos="fade-up">
            <img src="${service.image}" alt="${service.name}">
            <h3>${service.name}</h3>
            <p>${service.description}</p>
            <p class="price">₹${service.price.toLocaleString("en-IN")}</p>
            <button type="button" class="book-btn" data-service="${service.name}">  Book Now</button>
        </article>
    `;
});
// Shoot Type Prompt
document.getElementById("service-list").addEventListener("click", function(event) {
    if (event.target.classList.contains("book-btn")) {
        const shootType = event.target.dataset.service;
        const confirmed = confirm("Would you like to continue with your booking enquiry?");
        if (!confirmed) {
             return;
        }
        const customerChoice = prompt(
            "You selected " + shootType + " Photography!\nWhat type of photoshoot would you like?"
        );
        if (customerChoice !== null && customerChoice.trim() !== "") {
            alert("Thank you! Your " + shootType +
                  " photography enquiry is noted. You requested: " +
                  customerChoice);
        } else if (customerChoice !== null) {
            alert("Please enter your photoshoot requirements.");
        }
    }
});
// Cart counter
let cartCount = 0;
const cartCountDisplay = document.getElementById("cart-count");
const bookButtons = document.querySelectorAll(".book-btn");
bookButtons.forEach(function(button) {
    button.addEventListener("click", function() {
        cartCount++;
        cartCountDisplay.textContent = cartCount;
        alert("Service added to your cart!");
    });
});
// Time-Based Greeting
const greeting = document.getElementById("greeting");
const currentHour = new Date().getHours();
if (currentHour < 12) {
    greeting.textContent = "Good Morning! Welcome to Dreamscape Studio ";
}
else if (currentHour < 17) {
    greeting.textContent = "Good Afternoon! Welcome to Dreamscape Studio ";
}
else {
    greeting.textContent = "Good Evening! Welcome to Dreamscape Studio ";
}
// Display Current Year
const year = document.getElementById("current-year");
year.textContent = new Date().getFullYear();
// Contact Form Validation
const contactForm = document.getElementById("contact-form");
contactForm.addEventListener("submit", function(event) {
    event.preventDefault();
    const name = document.getElementById("name").value.trim();
    const email = document.getElementById("email").value.trim();
    const message = document.getElementById("message").value.trim();
    const formMessage = document.getElementById("form-message");
    if (name.length < 3) {
        formMessage.textContent = "Name must contain at least 3 characters.";
        formMessage.style.color = "red";
    }
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        formMessage.textContent = "Please enter a valid email address.";
        formMessage.style.color = "red";
    }
    else if (message.length < 10) {
        formMessage.textContent = "Message must contain at least 10 characters.";
        formMessage.style.color = "red";
    }
    else {
        formMessage.textContent = "Thank you! Your message has been validated successfully.";
        formMessage.style.color = "green";
        contactForm.reset();
    }
});
// External Link Confirmation
const externalLinks = document.querySelectorAll(".external-link");
externalLinks.forEach(function(link) {
    link.addEventListener("click", function(event) {
        const confirmVisit = confirm(
            "You are about to visit an external website. Do you want to continue?"
        );
        if (!confirmVisit) {
            event.preventDefault();
        }
    });
});
const themeToggle = document.getElementById("theme-toggle");
themeToggle.addEventListener("click", function() {
    document.body.classList.toggle("dark");

    if (document.body.classList.contains("dark")) {
        themeToggle.textContent = "Light Mode";
    } else {
        themeToggle.textContent = "Dark Mode";
    }
});
// Initialize AOS animation library
AOS.init({
    duration: 1000,
    once: true
});
// Background Music On/Off Button
const music = document.getElementById("backgroundMusic");
const musicButton = document.getElementById("musicButton");
musicButton.addEventListener("click", function () {
    if (music.paused) {
        music.play()
            .then(function () {
                musicButton.textContent = "Turn Music Off";
            })
            .catch(function () {
                alert("Unable to play music. Please try again.");
            });
    } else {
        music.pause();
        musicButton.textContent = "Turn Music On";
    }
});
