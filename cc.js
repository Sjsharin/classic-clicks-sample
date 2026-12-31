
document.addEventListener("DOMContentLoaded", () => {

    // =====================================
    // 1. MOBILE NAVIGATION MENU
    // =====================================

    const menuToggle = document.getElementById("menuToggle");
    const navLinks = document.getElementById("navLinks");

    if (menuToggle && navLinks) {
        menuToggle.addEventListener("click", () => {
            navLinks.classList.toggle("show");

            menuToggle.setAttribute(
                "aria-expanded",
                navLinks.classList.contains("show")
            );
        });

        navLinks.querySelectorAll("a").forEach(link => {
            link.addEventListener("click", () => {
                navLinks.classList.remove("show");
                menuToggle.setAttribute("aria-expanded", "false");
            });
        });
    }


    // =====================================
    // 2. NAVBAR SCROLL EFFECT
    // =====================================

    const navbar = document.querySelector(".navbar");

    function updateNavbar() {
        if (navbar) {
            navbar.classList.toggle("scrolled", window.scrollY > 50);
        }
    }

    window.addEventListener("scroll", updateNavbar);
    updateNavbar();


    // =====================================
    // 3. HERO IMAGE AND VIDEO SLIDESHOW
    // =====================================

    const heroMedia = document.getElementById("heroMedia");
    const heroDots = document.getElementById("heroDots");

    if (heroMedia) {

        const slides = [
            { type: "image", src: "images/hero1.jpg" },
            { type: "image", src: "images/hero2.jpg" },
            { type: "video", src: "videos/hero-video1.mp4" },
            { type: "image", src: "images/hero3.jpg" },
            { type: "video", src: "videos/hero-video2.mp4" },
            { type: "image", src: "images/hero4.jpg" }
        ];

        let currentSlide = 0;
        let slideTimer;

        heroMedia.innerHTML = "";

        if (heroDots) heroDots.innerHTML = "";

        const slideElements = [];

        slides.forEach((slide, index) => {
            let element;

            if (slide.type === "video") {
                element = document.createElement("video");
                element.src = slide.src;
                element.muted = true;
                element.loop = false;
                element.playsInline = true;
                element.preload = "auto";
            } else {
                element = document.createElement("img");
                element.src = slide.src;
                element.alt = "Classic Clicks Photography";
            }

            element.classList.add("hero-slide");

            if (index === 0) element.classList.add("active");

            heroMedia.appendChild(element);
            slideElements.push(element);

            if (heroDots) {
                const dot = document.createElement("button");
                dot.classList.add("hero-dot");
                dot.setAttribute("aria-label", `Go to slide ${index + 1}`);
                if (index === 0) dot.classList.add("active");

                dot.addEventListener("click", () => showSlide(index));
                heroDots.appendChild(dot);
            }
        });

        function showSlide(index) {
            clearTimeout(slideTimer);

            slideElements.forEach((element, i) => {
                element.classList.remove("active");

                if (element.tagName === "VIDEO") {
                    element.pause();
                    element.currentTime = 0;
                }

                if (heroDots && heroDots.children[i]) {
                    heroDots.children[i].classList.remove("active");
                }
            });

            currentSlide = index;
            const activeElement = slideElements[currentSlide];

            activeElement.classList.add("active");

            if (heroDots && heroDots.children[currentSlide]) {
                heroDots.children[currentSlide].classList.add("active");
            }

            if (activeElement.tagName === "VIDEO") {
                activeElement.play()
                    .then(() => {
                        activeElement.onended = nextSlide;
                    })
                    .catch(() => {
                        slideTimer = setTimeout(nextSlide, 6000);
                    });

                activeElement.onerror = nextSlide;
            } else {
                slideTimer = setTimeout(nextSlide, 5000);
            }
        }

        function nextSlide() {
            showSlide((currentSlide + 1) % slides.length);
        }

        showSlide(0);
    }


    // =====================================
    // 4. PORTFOLIO CARD ANIMATION
    // =====================================

    const portfolioCards = document.querySelectorAll(".portfolio-card");

    if ("IntersectionObserver" in window) {
        const portfolioObserver = new IntersectionObserver((entries, observer) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const index = Array.from(portfolioCards).indexOf(entry.target);

                    setTimeout(() => {
                        entry.target.classList.add("visible");
                    }, index * 200);

                    observer.unobserve(entry.target);
                }
            });
        }, { threshold: 0.15 });

        portfolioCards.forEach(card => portfolioObserver.observe(card));
    } else {
        portfolioCards.forEach(card => card.classList.add("visible"));
    }


    // =====================================
    // 5. ABOUT SECTION REVEAL
    // =====================================

    const aboutSection = document.querySelector(".about");

    // =====================================
    // 6. TESTIMONIALS REVEAL
    // =====================================

    const testimonialSection = document.querySelector(".testimonials");

    [aboutSection, testimonialSection].forEach(section => {
        if (!section) return;

        if ("IntersectionObserver" in window) {
            const sectionObserver = new IntersectionObserver((entries, observer) => {
                entries.forEach(entry => {
                    if (entry.isIntersecting) {
                        section.classList.add("visible");
                        observer.unobserve(section);
                    }
                });
            }, { threshold: 0.2 });

            sectionObserver.observe(section);
        } else {
            section.classList.add("visible");
        }
    });


    // =====================================
    // 7. CLIENT TESTIMONIAL SLIDESHOW
    // =====================================

    const testimonialImage = document.getElementById("testimonialImage");
    const testimonialMessage = document.getElementById("testimonialMessage");
    const testimonialAuthor = document.getElementById("testimonialAuthor");
    const testimonialDots = document.getElementById("testimonialDots");

    const previousButton = document.getElementById("prevTestimonial");
    const nextButton = document.getElementById("nextTestimonial");

    const defaultReviews = [
        {
            name: "A Happy Couple",
            image: "images/client1.jpg",
            message: "Classic Clicks captured our special day so beautifully. Every photo feels natural, emotional and truly us.",
            rating: 5
        },
        {
            name: "Client 02",
            image: "images/client2.jpg",
            message: "Replace this demonstration message with a genuine customer review.",
            rating: 5
        },
        {
            name: "Client 03",
            image: "images/client3.jpg",
            message: "Replace this demonstration message with a genuine customer review.",
            rating: 5
        }
    ];

    let reviews = [...defaultReviews];
    let currentReview = 0;

    // Load reviews saved in this browser
    try {
        const savedReviews = JSON.parse(
            localStorage.getItem("classicClicksReviews")
        );

        if (Array.isArray(savedReviews)) {
            reviews = [...defaultReviews, ...savedReviews];
        }
    } catch (error) {
        console.warn("Saved reviews could not be loaded.");
    }

    function displayReview(index) {
        if (!testimonialImage || !testimonialMessage || !testimonialAuthor) {
            return;
        }

        currentReview = (index + reviews.length) % reviews.length;

        const review = reviews[currentReview];

        // Restart the text animation
        const textContainer = document.querySelector(".testimonial-text");

        if (textContainer) {
            textContainer.classList.remove("review-changing");
            void textContainer.offsetWidth;
            textContainer.classList.add("review-changing");
        }

        testimonialImage.style.opacity = "0";

        setTimeout(() => {
            testimonialImage.src = review.image;
            testimonialImage.alt = review.name;
            testimonialImage.style.opacity = "1";
        }, 180);

        testimonialImage.onerror = () => {
            testimonialImage.src = "images/client1.jpg";
        };

        testimonialMessage.textContent = review.message;
        testimonialAuthor.textContent = "— " + review.name;

        // Add star rating
        let ratingElement = document.getElementById("testimonialRating");

        if (!ratingElement) {
            ratingElement = document.createElement("div");
            ratingElement.id = "testimonialRating";
            ratingElement.className = "testimonial-rating";

            testimonialAuthor.insertAdjacentElement("afterend", ratingElement);
        }

        const rating = Math.max(0, Math.min(5, Number(review.rating) || 0));

        ratingElement.textContent =
            "★".repeat(rating) + "☆".repeat(5 - rating);

        // Update client number
        let clientNumber = document.getElementById("testimonialClientNumber");

        if (!clientNumber) {
            clientNumber = document.createElement("div");
            clientNumber.id = "testimonialClientNumber";
            clientNumber.className = "testimonial-client-number";

            if (textContainer) {
                textContainer.insertBefore(
                    clientNumber,
                    textContainer.firstChild
                );
            }
        }

        clientNumber.textContent =
            "CLIENT " + String(currentReview + 1).padStart(2, "0");

        // Update navigation dots
        if (testimonialDots) {
            testimonialDots.innerHTML = "";

            reviews.forEach((item, i) => {
                const dot = document.createElement("button");

                dot.type = "button";
                dot.setAttribute("aria-label", `View client ${i + 1}`);

                if (i === currentReview) {
                    dot.classList.add("active");
                }

                dot.addEventListener("click", () => displayReview(i));

                testimonialDots.appendChild(dot);
            });
        }
    }

    if (reviews.length > 0) {
        displayReview(0);
    }

    if (previousButton) {
        previousButton.addEventListener("click", () => {
            displayReview(currentReview - 1);
        });
    }

    if (nextButton) {
        nextButton.addEventListener("click", () => {
            displayReview(currentReview + 1);
        });
    }


    // =====================================
    // 8. CLIENT REVIEW SUBMISSION
    // =====================================

    const reviewForm = document.getElementById("clientReviewForm");
    const reviewName = document.getElementById("reviewName");
    const reviewMessage = document.getElementById("reviewMessage");
    const reviewPhoto = document.getElementById("reviewPhoto");
    const reviewStatus = document.getElementById("reviewStatus");
    const reviewStars = document.querySelectorAll("[data-rating]");

    let selectedRating = 0;

    reviewStars.forEach(star => {
        star.addEventListener("click", () => {
            selectedRating = Number(star.dataset.rating);

            reviewStars.forEach(item => {
                const value = Number(item.dataset.rating);
                item.classList.toggle("selected", value <= selectedRating);
            });
        });
    });

    if (reviewForm) {
        reviewForm.addEventListener("submit", event => {
            event.preventDefault();

            const name = reviewName.value.trim();
            const message = reviewMessage.value.trim();
            const photoFile = reviewPhoto.files[0];

            if (!name || !message || selectedRating < 1) {
                reviewStatus.textContent =
                    "Please enter your name, review and star rating.";
                return;
            }

            if (!photoFile) {
                reviewStatus.textContent = "Please upload your photo.";
                return;
            }

            if (!photoFile.type.startsWith("image/")) {
                reviewStatus.textContent = "Please select a valid image.";
                return;
            }

            if (photoFile.size > 1.5 * 1024 * 1024) {
                reviewStatus.textContent =
                    "Please choose an image smaller than 1.5 MB.";
                return;
            }

            const reader = new FileReader();

            reader.onload = () => {
                const newReview = {
                    name: name,
                    message: message,
                    image: reader.result,
                    rating: selectedRating
                };

                try {
                    const savedReviews = JSON.parse(
                        localStorage.getItem("classicClicksReviews") || "[]"
                    );

                    if (!Array.isArray(savedReviews)) {
                        throw new Error("Invalid saved review data");
                    }

                    savedReviews.push(newReview);

                    localStorage.setItem(
                        "classicClicksReviews",
                        JSON.stringify(savedReviews)
                    );

                    reviews.push(newReview);

                    displayReview(reviews.length - 1);

                    reviewForm.reset();
                    selectedRating = 0;

                    reviewStars.forEach(star => {
                        star.classList.remove("selected");
                    });

                    reviewStatus.textContent =
                        "Thank you! Your review has been added on this device.";

                } catch (error) {
                    reviewStatus.textContent =
                        "Could not save this review. Try a smaller photo.";
                }
            };

            reader.onerror = () => {
                reviewStatus.textContent = "Unable to read the selected photo.";
            };

            reader.readAsDataURL(photoFile);
        });
    }

});

// OPEN / CLOSE SHARE YOUR EXPERIENCE SECTION

const openReviewBtn = document.getElementById("openReviewBtn");
const reviewSection = document.getElementById("review");
const testimonialsSection = document.getElementById("testimonials");

if (openReviewBtn && reviewSection) {

    openReviewBtn.addEventListener("click", () => {

        const isOpen = reviewSection.classList.contains("review-open");

        if (!isOpen) {

            // OPEN REVIEW FORM
            reviewSection.classList.add("review-open");
            openReviewBtn.classList.add("active");

            openReviewBtn.innerHTML =
                'Close Review <i class="fa-solid fa-arrow-down"></i>';

            openReviewBtn.setAttribute("aria-expanded", "true");

            setTimeout(() => {
                reviewSection.scrollIntoView({
                    behavior: "smooth",
                    block: "start"
                });
            }, 250);

        } else {

            // CLOSE REVIEW FORM
            reviewSection.classList.remove("review-open");
            openReviewBtn.classList.remove("active");

            openReviewBtn.innerHTML =
                'Share Your Experience <i class="fa-solid fa-arrow-down"></i>';

            openReviewBtn.setAttribute("aria-expanded", "false");

            if (testimonialsSection) {
                testimonialsSection.scrollIntoView({
                    behavior: "smooth",
                    block: "start"
                });
            }
        }

    });

}
