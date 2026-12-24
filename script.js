
// MOBILE NAVIGATION

const menuToggle = document.getElementById("menu-toggle");

const navLinks = document.getElementById("nav-links");


// Open and close menu

menuToggle.addEventListener("click", function() {

    navLinks.classList.toggle("active");

    const isOpen = navLinks.classList.contains("active");

    menuToggle.setAttribute("aria-expanded", isOpen);

});


// Close menu after clicking a navigation link

document.querySelectorAll(".nav-links a").forEach(function(link) {

    link.addEventListener("click", function() {

        navLinks.classList.remove("active");

        menuToggle.setAttribute("aria-expanded", "false");

    });

});

// ACTIVE NAVIGATION ON SCROLL

const sections = document.querySelectorAll("section");

const navigationLinks = document.querySelectorAll(".nav-links a");


window.addEventListener("scroll", function() {

    let currentSection = "";

    sections.forEach(function(section) {

        const sectionTop = section.offsetTop;

        const sectionHeight = section.offsetHeight;

        if (window.scrollY >= sectionTop - 150) {

            currentSection = section.getAttribute("id");

        }

    });


    navigationLinks.forEach(function(link) {

        link.classList.remove("active-link");

        if (link.getAttribute("href") === "#" + currentSection) {

            link.classList.add("active-link");

        }

    });

});

// SCROLL REVEAL

const revealElements = document.querySelectorAll(
    ".about-container, .skill-card, .project-card, .timeline-card, .education-card, .contact-content"
);


const revealObserver = new IntersectionObserver(function(entries) {

    entries.forEach(function(entry) {

        if (entry.isIntersecting) {

            entry.target.classList.add("show");

            revealObserver.unobserve(entry.target);

        }

    });

}, {
    threshold: 0.15
});


revealElements.forEach(function(element) {

    element.classList.add("reveal");

    revealObserver.observe(element);

});

// BACK TO TOP FUNCTIONALITY

const backToTop = document.getElementById("back-to-top");


// Show button after scrolling

window.addEventListener("scroll", function() {

    if (window.scrollY > 400) {

        backToTop.classList.add("show");

    } else {

        backToTop.classList.remove("show");

    }

});


// Scroll to top when clicked

backToTop.addEventListener("click", function() {

    window.scrollTo({

        top: 0,

        behavior: "smooth"

    });

});
