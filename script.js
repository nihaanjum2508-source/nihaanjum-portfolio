// NAVBAR ACTIVE LINK

const sections = document.querySelectorAll("section");

const navLinks = document.querySelectorAll("nav ul li a");


function updateActiveLink() {

    let current = "home";

    sections.forEach(function (section) {

        const sectionTop = section.offsetTop - 150;

        const sectionHeight = section.offsetHeight;

        if (
            window.scrollY >= sectionTop &&
            window.scrollY < sectionTop + sectionHeight
        ) {

            current = section.getAttribute("id");

        }

    });


    navLinks.forEach(function (link) {

        link.classList.remove("active");

        if (link.getAttribute("href") === "#" + current) {

            link.classList.add("active");

        }

    });

}


window.addEventListener("scroll", updateActiveLink);

window.addEventListener("load", updateActiveLink);


// NAVBAR CLICK ACTIVE EFFECT

navLinks.forEach(function (link) {

    link.addEventListener("click", function () {

        navLinks.forEach(function (item) {

            item.classList.remove("active");

        });

        link.classList.add("active");

    });

});


// UI/UX PROJECT POPUP

const uiuxOpen = document.getElementById("uiux-open");

const uiuxModal = document.getElementById("uiux-modal");

const modalClose = document.getElementById("modal-close");


function openModal() {

    uiuxModal.classList.add("show");

    document.body.style.overflow = "hidden";

}


function closeModal() {

    uiuxModal.classList.remove("show");

    document.body.style.overflow = "auto";

}


// Open popup

uiuxOpen.addEventListener("click", openModal);


// Keyboard support

uiuxOpen.addEventListener("keydown", function (event) {

    if (event.key === "Enter" || event.key === " ") {

        event.preventDefault();

        openModal();

    }

});


// Close button

modalClose.addEventListener("click", closeModal);


// Close by clicking outside

uiuxModal.addEventListener("click", function (event) {

    if (event.target === uiuxModal) {

        closeModal();

    }

});


// Close using Escape key

document.addEventListener("keydown", function (event) {

    if (
        event.key === "Escape" &&
        uiuxModal.classList.contains("show")
    ) {

        closeModal();

    }

});


// CONTACT FORM

const contactForm = document.getElementById("contact-form");

const successMessage = document.getElementById("success-message");

const sendButton = document.querySelector(".send-btn");


let confirmationTimer;


contactForm.addEventListener("submit", function (event) {

    event.preventDefault();

    sendButton.textContent = "Received ✓";

    successMessage.style.display = "block";

    contactForm.reset();

    clearTimeout(confirmationTimer);


    confirmationTimer = setTimeout(function () {

        sendButton.textContent = "Send Message ↗";

        successMessage.style.display = "none";

    }, 4000);

});