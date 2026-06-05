/* =========================================================
   BUCRAFT JS FRAMEWORK 2026
   STREAMVERSE EDITION
========================================================= */

document.addEventListener("DOMContentLoaded", () => {

    Bucraft.init();

});

const Bucraft = {

    init() {

        this.headerScroll();

        this.heroSlider();

        this.mobileMenu();

        this.backToTop();

        this.revealAnimations();

        this.lazyLoading();

        this.newsletterForm();

        this.smoothScroll();

        this.scrollProgress();

        this.cardEffects();

        console.log(
            "%cBUCRAFT 2026 LOADED",
            "color:#E50914;font-size:18px;font-weight:bold;"
        );

    },

    /* =====================================
       HEADER
    ===================================== */

    headerScroll() {

        const header =
            document.querySelector(".header");

        if (!header) return;

        window.addEventListener("scroll", () => {

            if (window.scrollY > 50) {

                header.classList.add("scrolled");

            } else {

                header.classList.remove("scrolled");

            }

        });

    },

    /* =====================================
       HERO SLIDER
    ===================================== */

    heroSlider() {

        const slides =
            document.querySelectorAll(".slide");

        if (!slides.length) return;

        let current = 0;

        const nextSlide = () => {

            slides[current].classList.remove("active");

            current++;

            if (current >= slides.length) {

                current = 0;

            }

            slides[current].classList.add("active");

        };

        setInterval(nextSlide, 6000);

    },

    /* =====================================
       MOBILE MENU
    ===================================== */

    mobileMenu() {

        const button =
            document.querySelector(".mobile-menu-btn");

        const menu =
            document.querySelector(".navbar");

        if (!button || !menu) return;

        button.addEventListener("click", () => {

            menu.classList.toggle("active");

        });

    },

    /* =====================================
       BACK TO TOP
    ===================================== */

    backToTop() {

        const button =
            document.createElement("button");

        button.className = "back-to-top";

        button.innerHTML = "↑";

        document.body.appendChild(button);

        window.addEventListener("scroll", () => {

            if (window.scrollY > 500) {

                button.classList.add("show");

            } else {

                button.classList.remove("show");

            }

        });

        button.addEventListener("click", () => {

            window.scrollTo({

                top: 0,

                behavior: "smooth"

            });

        });

    },

    /* =====================================
       REVEAL EFFECT
    ===================================== */

    revealAnimations() {

        const elements =
            document.querySelectorAll(
                ".section, .media-card, .category, .rank-item"
            );

        const observer =
            new IntersectionObserver((entries) => {

                entries.forEach(entry => {

                    if (entry.isIntersecting) {

                        entry.target.classList.add(
                            "fade-in"
                        );

                    }

                });

            }, {

                threshold: 0.15

            });

        elements.forEach(el => {

            observer.observe(el);

        });

    },

    /* =====================================
       LAZY LOAD IMAGES
    ===================================== */

    lazyLoading() {

        const images =
            document.querySelectorAll("img");

        const observer =
            new IntersectionObserver((entries) => {

                entries.forEach(entry => {

                    if (entry.isIntersecting) {

                        const img =
                            entry.target;

                        if (img.dataset.src) {

                            img.src =
                                img.dataset.src;

                        }

                        observer.unobserve(img);

                    }

                });

            });

        images.forEach(img => {

            observer.observe(img);

        });

    },

    /* =====================================
       NEWSLETTER
    ===================================== */

    newsletterForm() {

        const form =
            document.querySelector(
                ".newsletter form"
            );

        if (!form) return;

        form.addEventListener("submit", e => {

            e.preventDefault();

            const email =
                form.querySelector("input");

            const value =
                email.value.trim();

            const regex =
                /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

            if (!regex.test(value)) {

                alert(
                    "Ingrese un correo válido"
                );

                return;
            }

            alert(
                "Suscripción realizada correctamente"
            );

            form.reset();

        });

    },

    /* =====================================
       SMOOTH SCROLL LINKS
    ===================================== */

    smoothScroll() {

        const links =
            document.querySelectorAll(
                'a[href^="#"]'
            );

        links.forEach(link => {

            link.addEventListener("click", e => {

                const target =
                    document.querySelector(
                        link.getAttribute("href")
                    );

                if (!target) return;

                e.preventDefault();

                target.scrollIntoView({

                    behavior: "smooth"

                });

            });

        });

    },

    /* =====================================
       SCROLL PROGRESS
    ===================================== */

    scrollProgress() {

        const progress =
            document.createElement("div");

        progress.style.position = "fixed";

        progress.style.top = "0";

        progress.style.left = "0";

        progress.style.height = "4px";

        progress.style.width = "0";

        progress.style.zIndex = "99999";

        progress.style.background =
            "#E50914";

        document.body.appendChild(progress);

        window.addEventListener("scroll", () => {

            const totalHeight =
                document.documentElement.scrollHeight -
                window.innerHeight;

            const progressValue =
                (window.scrollY / totalHeight) * 100;

            progress.style.width =
                progressValue + "%";

        });

    },

    /* =====================================
       CARD EFFECTS
    ===================================== */

    cardEffects() {

        const cards =
            document.querySelectorAll(
                ".media-card"
            );

        cards.forEach(card => {

            card.addEventListener("mousemove",
                e => {

                    const rect =
                        card.getBoundingClientRect();

                    const x =
                        e.clientX - rect.left;

                    const y =
                        e.clientY - rect.top;

                    card.style.transform =
                        `
                        perspective(1000px)
                        rotateY(${(x - rect.width/2)/30}deg)
                        rotateX(${-(y - rect.height/2)/30}deg)
                        scale(1.05)
                        `;

                });

            card.addEventListener("mouseleave",
                () => {

                    card.style.transform =
                        "";

                });

        });

    }

};

/* =========================================================
   OPTIONAL UTILITIES
========================================================= */

const Utils = {

    random(min, max) {

        return Math.floor(
            Math.random() *
            (max - min + 1)
        ) + min;

    },

    debounce(func, wait) {

        let timeout;

        return (...args) => {

            clearTimeout(timeout);

            timeout =
                setTimeout(() => {

                    func.apply(
                        this,
                        args
                    );

                }, wait);

        };

    }

};

/* =========================================================
   PERFORMANCE LOGGER
========================================================= */

window.addEventListener("load", () => {

    const timing =
        performance.now();

    console.log(

        "Page Loaded:",
        Math.round(timing) + "ms"

    );

});

/* =========================================================
   END BUCRAFT JS
========================================================= */