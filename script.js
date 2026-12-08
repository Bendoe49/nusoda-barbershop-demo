
document.addEventListener("DOMContentLoaded", () => {

    // =====================================
    // MOBILE NAVIGATION
    // =====================================

    const menuToggle = document.getElementById("menuToggle");
    const navbar = document.getElementById("navbar");

    if (menuToggle && navbar) {

        function closeMenu() {
            navbar.classList.remove("active");
            menuToggle.classList.remove("active");

            menuToggle.setAttribute("aria-expanded", "false");
            menuToggle.setAttribute(
                "aria-label",
                "Open navigation menu"
            );
        }

        menuToggle.addEventListener("click", () => {

            const isOpen = navbar.classList.toggle("active");

            menuToggle.classList.toggle("active");

            menuToggle.setAttribute("aria-expanded", isOpen);
            menuToggle.setAttribute(
                "aria-label",
                isOpen ? "Close navigation menu" : "Open navigation menu"
            );

        });

        navbar.querySelectorAll("a").forEach(link => {

            link.addEventListener("click", closeMenu);

        });

        document.addEventListener("click", event => {

            if (
                !navbar.contains(event.target) &&
                !menuToggle.contains(event.target)
            ) {
                closeMenu();
            }

        });

        document.addEventListener("keydown", event => {

            if (event.key === "Escape") {
                closeMenu();
            }

        });

    }


    // =====================================
    // SCROLLING HEADER EFFECT
    // =====================================

    const header = document.querySelector(".header");

    function updateHeader() {

        if (header) {

            header.classList.toggle(
                "scrolled",
                window.scrollY > 50
            );

        }

    }

    window.addEventListener("scroll", updateHeader, {
        passive: true
    });

    updateHeader();


    // =====================================
    // SMOOTH NAVIGATION
    // =====================================

    const navigationLinks = document.querySelectorAll(
        '.navbar a, .book-btn, .hero-btn'
    );

    navigationLinks.forEach(link => {

        link.addEventListener("click", function(event) {

            const targetId = this.getAttribute("href");

            if (targetId && targetId.startsWith("#")) {

                const target = document.querySelector(targetId);

                if (target) {

                    event.preventDefault();

                    target.scrollIntoView({
                        behavior: "smooth"
                    });

                }

            }

        });

    });


    // =====================================
    // SCROLL REVEAL ANIMATIONS
    // =====================================

    const revealElements = document.querySelectorAll(
        '.service-card, .section-heading, .gallery-item, .about-content, .about-image, .booking-content, .booking-form'
    );

    if ("IntersectionObserver" in window) {

        const observer = new IntersectionObserver(entries => {

            entries.forEach(entry => {

                if (entry.isIntersecting) {

                    entry.target.classList.add("visible");

                    observer.unobserve(entry.target);

                }

            });

        }, {
            threshold: 0.15
        });

        revealElements.forEach(element => {

            element.classList.add("reveal");

            observer.observe(element);

        });

    }


    // =====================================
    // SET MINIMUM BOOKING DATE
    // =====================================

    const bookingDate = document.getElementById("bookingDate");

    if (bookingDate) {

        const today = new Date();

        const localToday = new Date(
            today.getTime() - today.getTimezoneOffset() * 60000
        ).toISOString().split("T")[0];

        bookingDate.min = localToday;

    }


    // =====================================
    // WHATSAPP BOOKING FORM
    // =====================================

    const bookingForm = document.getElementById("bookingForm");

    if (bookingForm) {

        bookingForm.addEventListener("submit", function(event) {

            event.preventDefault();

            const name = document
                .getElementById("customerName")
                .value.trim();

            const phone = document
                .getElementById("customerPhone")
                .value.trim();

            const service = document
                .getElementById("service")
                .value;

            const date = document
                .getElementById("bookingDate")
                .value;

            const time = document
                .getElementById("bookingTime")
                .value;


            if (!name || !phone || !service || !date || !time) {

                alert("Please complete all booking fields.");

                return;

            }


            // PLACEHOLDER NUMBER — REPLACE BEFORE LAUNCH

            const businessNumber = "2348012345678";


            const message = [
                "Hello! I would like to request an appointment.",
                "",
                `Name: ${name}`,
                `Phone: ${phone}`,
                `Service: ${service}`,
                `Date: ${date}`,
                `Time: ${time}`
            ].join("\n");


            const whatsappURL =
                `https://wa.me/${businessNumber}?text=${encodeURIComponent(message)}`;

            window.open(whatsappURL, "_blank");

        });

    }


    // =====================================
    // SCROLL TO TOP BUTTON
    // =====================================

    const scrollTopBtn = document.getElementById("scrollTopBtn");

    if (scrollTopBtn) {

        function updateScrollButton() {

            scrollTopBtn.classList.toggle(
                "show",
                window.scrollY > 400
            );

        }

        window.addEventListener("scroll", updateScrollButton, {
            passive: true
        });

        updateScrollButton();

        scrollTopBtn.addEventListener("click", () => {

            window.scrollTo({
                top: 0,
                behavior: "smooth"
            });

        });

    }


    // =====================================
    // AUTOMATIC FOOTER YEAR
    // =====================================

    const currentYear = document.getElementById("currentYear");

    if (currentYear) {

        currentYear.textContent = new Date().getFullYear();

    }

});
