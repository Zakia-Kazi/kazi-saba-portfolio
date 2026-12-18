
// =================================
// KAZI SABA PORTFOLIO
// JavaScript
// =================================

document.addEventListener("DOMContentLoaded", () => {

    // MOBILE NAVIGATION

    const menuToggle = document.getElementById("menuToggle");
    const navLinks = document.getElementById("navLinks");
    const navItems = document.querySelectorAll(".nav-link");

    menuToggle.addEventListener("click", () => {

        const isOpen = navLinks.classList.toggle("open");

        menuToggle.setAttribute("aria-expanded", isOpen);

    });


    // CLOSE MOBILE MENU AFTER CLICKING A LINK

    navItems.forEach((link) => {

        link.addEventListener("click", () => {

            navLinks.classList.remove("open");
            menuToggle.setAttribute("aria-expanded", "false");

        });

    });


    // CURRENT YEAR IN FOOTER

    const year = document.getElementById("year");

    if (year) {
        year.textContent = new Date().getFullYear();
    }


    // PROJECT CARD SCROLL ANIMATION

    const projectCards = document.querySelectorAll(".project-card");

    const cardObserver = new IntersectionObserver((entries, observer) => {

        entries.forEach((entry) => {

            if (entry.isIntersecting) {

                entry.target.classList.add("show");

                observer.unobserve(entry.target);

            }

        });

    }, {
        threshold: 0.12
    });

    projectCards.forEach((card) => {
        cardObserver.observe(card);
    });


    // SECTION SCROLL ANIMATION

    const revealElements = document.querySelectorAll(
        ".section-heading, .about-container, .skill-card, .contact-content"
    );

    revealElements.forEach((element) => {
        element.classList.add("reveal");
    });

    const revealObserver = new IntersectionObserver((entries, observer) => {

        entries.forEach((entry) => {

            if (entry.isIntersecting) {

                entry.target.classList.add("visible");

                observer.unobserve(entry.target);

            }

        });

    }, {
        threshold: 0.1
    });

    revealElements.forEach((element) => {
        revealObserver.observe(element);
    });


    // ACTIVE NAVIGATION LINK

    const sections = document.querySelectorAll("section[id]");

    const sectionObserver = new IntersectionObserver((entries) => {

        entries.forEach((entry) => {

            if (entry.isIntersecting) {

                const currentId = entry.target.id;

                navItems.forEach((link) => {

                    link.classList.toggle(
                        "active",
                        link.getAttribute("href") === "#" + currentId
                    );

                });

            }

        });

    }, {
        rootMargin: "-30% 0px -60% 0px"
    });

    sections.forEach((section) => {
        sectionObserver.observe(section);
    });


    console.log("Kazi Saba Portfolio loaded successfully!");

});

// INITIALIZE EMAILJS
emailjs.init({
    publicKey: "r4tUaxfcoss2TLCiH"
});

// CONTACT FORM
const contactForm = document.getElementById("contactForm");
const formMessage = document.getElementById("formMessage");

contactForm.addEventListener("submit", function(event) {

    event.preventDefault();

    const button = contactForm.querySelector("button");

    button.disabled = true;
    button.textContent = "Sending...";

    emailjs.sendForm(
        "service_a8w1ytw",
        "template_r18rg8m",
        contactForm
    )
    .then(function() {

        formMessage.textContent =
            "Your message has been sent successfully!";

        formMessage.style.color = "green";

        contactForm.reset();

    })
    .catch(function(error) {

        console.error("EmailJS Error:", error);

        formMessage.textContent =
            "Message could not be sent. Please try again.";

        formMessage.style.color = "red";

    })
    .finally(function() {

        button.disabled = false;
        button.textContent = "Send Message ↗";

    });

});
