// Main Carousel
document.addEventListener('DOMContentLoaded', function () {

    const progressBar = document.getElementById('progress-bar');

    const carouselItems = document.querySelectorAll('.carousel-item');
    const carouselIndicators = document.querySelectorAll('.carousel-indicator');
    const prevBtn = document.querySelector('.carousel-control.prev');
    const nextBtn = document.querySelector('.carousel-control.next');
    let currentIndex = 0;
    let carouselInterval;

    const achievementsInner = document.getElementById('achievements-inner');
    const achievementCards = document.querySelectorAll('.achievement-card');
    const achievementIndicators = document.querySelectorAll('.achievement-indicator');
    const prevBtnA = document.getElementById('achievement-prev');
    const nextBtnA = document.getElementById('achievement-next');
    let currentAchievementIndex = 0;
    let achievementInterval;

    const reviewsTrack = document.getElementById('reviews-track');
    const reviewSlides = document.querySelectorAll('.reviews-slide');
    const reviewIndicators = document.querySelectorAll('.review-indicator');
    const prevBtnR = document.getElementById('review-prev-btn');
    const nextBtnR = document.getElementById('review-next-btn');
    let currentReviewIndex = 0;
    let reviewInterval;

    const mobileNavToggle = document.getElementById('mobile-nav-toggle');
    const mobileNav = document.getElementById('mobile-nav');
    const overlay = document.getElementById('overlay');
    const sizeIndicator = document.getElementById('size-indicator');

    // Progress scroll indicator
    function updateProgressBar() {
        const winScroll = document.body.scrollTop || document.documentElement.scrollTop;
        const height = document.documentElement.scrollHeight - document.documentElement.clientHeight;
        const scrolled = (winScroll / height) * 100;
        progressBar.style.width = scrolled + '%';
    }

    // Smooth scroll to top function
    function scrollToTop() {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    }

    // Enhanced smooth scroll for anchor links
    function initSmoothScroll() {
        const anchorLinks = document.querySelectorAll('a[href^="#"]');

        anchorLinks.forEach(link => {
            link.addEventListener('click', function (e) {
                e.preventDefault();

                const targetId = this.getAttribute('href');
                if (targetId === '#') return;

                const targetElement = document.querySelector(targetId);
                if (targetElement) {
                    const headerHeight = document.querySelector('header').offsetHeight;
                    const targetPosition = targetElement.getBoundingClientRect().top + window.pageYOffset - headerHeight;

                    window.scrollTo({
                        top: targetPosition,
                        behavior: 'smooth'
                    });

                    // Update URL without jumping
                    if (history.pushState) {
                        history.pushState(null, null, targetId);
                    }
                }
            });
        });
    }

    // Add active class to navigation links based on scroll position
    function setActiveNavLink() {
        const sections = document.querySelectorAll('section');
        const navLinks = document.querySelectorAll('nav a');

        let currentSection = '';

        sections.forEach(section => {
            const sectionTop = section.offsetTop - 100;
            const sectionHeight = section.clientHeight;

            if (window.pageYOffset >= sectionTop && window.pageYOffset < sectionTop + sectionHeight) {
                currentSection = section.getAttribute('id');
            }
        });

        navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href') === `#${currentSection}`) {
                link.classList.add('active');
            }
        });
    }

    // Event listeners
    window.addEventListener('scroll', function () {
        updateProgressBar();
        setActiveNavLink();
    });

    // Initialize
    initSmoothScroll();

    function showSlide(index) {
        carouselItems.forEach(item => item.classList.remove('active'));
        carouselIndicators.forEach(indicator => indicator.classList.remove('active'));

        carouselItems[index].classList.add('active');
        carouselIndicators[index].classList.add('active');
        currentIndex = index;
    }

    function nextSlide() {
        let nextIndex = (currentIndex + 1) % carouselItems.length;
        showSlide(nextIndex);
    }

    function prevSlide() {
        let prevIndex = (currentIndex - 1 + carouselItems.length) % carouselItems.length;
        showSlide(prevIndex);
    }

    function startCarousel() {
        carouselInterval = setInterval(nextSlide, 5000);
    }

    function resetCarousel() {
        clearInterval(carouselInterval);
        startCarousel();
    }

    nextBtn.addEventListener('click', function () {
        nextSlide();
        resetCarousel();
    });

    prevBtn.addEventListener('click', function () {
        prevSlide();
        resetCarousel();
    });

    carouselIndicators.forEach((indicator, index) => {
        indicator.addEventListener('click', function () {
            showSlide(index);
            resetCarousel();
        });
    });

    startCarousel();

    // Popup Offer
    const popupOverlay = document.getElementById('popupOverlay');
    const popupClose = document.getElementById('popupClose');

    // Show popup after 3 seconds
    setTimeout(function () {
        popupOverlay.classList.add('active');
    }, 3000);

    popupClose.addEventListener('click', function () {
        popupOverlay.classList.remove('active');
    });




    // Scroll to Top Button
    const scrollTopBtn = document.getElementById('scrollTop');

    window.addEventListener('scroll', function () {
        if (window.pageYOffset > 300) {
            scrollTopBtn.classList.add('active');
        } else {
            scrollTopBtn.classList.remove('active');
        }
    });

    scrollTopBtn.addEventListener('click', function () {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });

    // Blog Category Filter
    const filterButtons = document.querySelectorAll('.blog-filter');
            const blogItems = document.querySelectorAll('.blog-item');
            
            filterButtons.forEach(button => {
                button.addEventListener('click', function() {
                    // Remove active class from all buttons
                    filterButtons.forEach(btn => btn.classList.remove('active'));
                    
                    // Add active class to clicked button
                    this.classList.add('active');
                    
                    const filterValue = this.getAttribute('data-filter');
                    
                    // Filter blog items
                    blogItems.forEach(item => {
                        if (filterValue === 'all' || item.getAttribute('data-category') === filterValue) {
                            item.style.display = 'block';
                            // Add animation when showing
                            item.classList.add('animate-fadeInUp');
                        } else {
                            item.style.display = 'none';
                        }
                    });
                });
            });

    // Contact Form Submission
    const contactForm = document.getElementById('contactForm');

    contactForm.addEventListener('submit', function (e) {
        e.preventDefault();
        alert('Thank you for your message! We will get back to you soon.');
        contactForm.reset();
    });

    function showAchievement(index) {
        achievementsInner.style.transform = `translateX(-${index * 100}%)`;

        achievementIndicators.forEach(indicator => indicator.classList.remove('active'));
        achievementIndicators[index].classList.add('active');

        currentAchievementIndex = index;
    }

    function nextAchievement() {
        let nextIndex = (currentAchievementIndex + 1) % achievementCards.length;
        showAchievement(nextIndex);
    }

    function prevAchievement() {
        let prevIndex = (currentAchievementIndex - 1 + achievementCards.length) % achievementCards.length;
        showAchievement(prevIndex);
    }

    function startAchievementCarousel() {
        achievementInterval = setInterval(nextAchievement, 5000);
    }

    function resetAchievementCarousel() {
        clearInterval(achievementInterval);
        startAchievementCarousel();
    }

    nextBtnA.addEventListener('click', function () {
        nextAchievement();
        resetAchievementCarousel();
    });

    prevBtnA.addEventListener('click', function () {
        prevAchievement();
        resetAchievementCarousel();
    });

    achievementIndicators.forEach((indicator, index) => {
        indicator.addEventListener('click', function () {
            showAchievement(index);
            resetAchievementCarousel();
        });
    });

    startAchievementCarousel();

    // Gallery Filtering
    const galleryFilters = document.querySelectorAll('.gallery-filter');
    const galleryItems = document.querySelectorAll('.gallery-item');

    galleryFilters.forEach(filter => {
        filter.addEventListener('click', function () {
            // Remove active class from all filters
            galleryFilters.forEach(f => f.classList.remove('active'));

            // Add active class to clicked filter
            this.classList.add('active');

            const filterValue = this.getAttribute('data-filter');

            // Show/hide gallery items based on filter
            galleryItems.forEach(item => {
                if (filterValue === 'all' || item.getAttribute('data-category') === filterValue) {
                    item.style.display = 'block';
                } else {
                    item.style.display = 'none';
                }
            });
        });
    });


    function showReviewSlide(index) {
        reviewsTrack.style.transform = `translateX(-${index * 100}%)`;

        reviewIndicators.forEach(indicator => indicator.classList.remove('active'));
        reviewIndicators[index].classList.add('active');

        currentReviewIndex = index;
    }

    function nextReviewSlide() {
        let nextIndex = (currentReviewIndex + 1) % reviewSlides.length;
        showReviewSlide(nextIndex);
    }

    function prevReviewSlide() {
        let prevIndex = (currentReviewIndex - 1 + reviewSlides.length) % reviewSlides.length;
        showReviewSlide(prevIndex);
    }

    function startReviewCarousel() {
        reviewInterval = setInterval(nextReviewSlide, 6000);
    }

    function resetReviewCarousel() {
        clearInterval(reviewInterval);
        startReviewCarousel();
    }

    nextBtnR.addEventListener('click', function () {
        nextReviewSlide();
        resetReviewCarousel();
    });

    prevBtnR.addEventListener('click', function () {
        prevReviewSlide();
        resetReviewCarousel();
    });

    reviewIndicators.forEach((indicator, index) => {
        indicator.addEventListener('click', function () {
            showReviewSlide(index);
            resetReviewCarousel();
        });
    });

    startReviewCarousel();

    // Star Rating System
    const ratingStars = document.querySelectorAll('.rating-star');
    const userRatingInput = document.getElementById('user-rating');

    ratingStars.forEach(star => {
        star.addEventListener('click', function () {
            const rating = parseInt(this.getAttribute('data-rating'));
            userRatingInput.value = rating;

            // Update star display
            ratingStars.forEach((s, index) => {
                if (index < rating) {
                    s.innerHTML = '<i class="fas fa-star"></i>';
                    s.classList.add('active');
                } else {
                    s.innerHTML = '<i class="far fa-star"></i>';
                    s.classList.remove('active');
                }
            });
        });

        // Add hover effect
        star.addEventListener('mouseover', function () {
            const rating = parseInt(this.getAttribute('data-rating'));

            ratingStars.forEach((s, index) => {
                if (index < rating) {
                    s.innerHTML = '<i class="fas fa-star"></i>';
                } else {
                    s.innerHTML = '<i class="far fa-star"></i>';
                }
            });
        });

        star.addEventListener('mouseout', function () {
            const currentRating = parseInt(userRatingInput.value);

            ratingStars.forEach((s, index) => {
                if (index < currentRating) {
                    s.innerHTML = '<i class="fas fa-star"></i>';
                } else {
                    s.innerHTML = '<i class="far fa-star"></i>';
                }
            });
        });
    });

    // Testimonial Form Submission
    const feedbackForm = document.getElementById('feedback-form');

    feedbackForm.addEventListener('submit', function (e) {
        e.preventDefault();

        const name = document.getElementById('reviewer-name').value;
        const rating = userRatingInput.value;

        if (rating === "0") {
            alert('Please provide a rating before submitting your testimonial.');
            return;
        }

        alert(`Thank you, ${name}! Your testimonial has been submitted. We appreciate your feedback.`);
        feedbackForm.reset();

        // Reset stars
        ratingStars.forEach(star => {
            star.innerHTML = '<i class="far fa-star"></i>';
            star.classList.remove('active');
        });
        userRatingInput.value = "0";
    });

    // nav responsive
    function toggleMobileMenu() {
        mobileNavToggle.classList.toggle('active');
        mobileNav.classList.toggle('active');
        overlay.classList.toggle('active');
        document.body.style.overflow = mobileNav.classList.contains('active') ? 'hidden' : '';
    }

    mobileNavToggle.addEventListener('click', toggleMobileMenu);
    overlay.addEventListener('click', toggleMobileMenu);

    // Update size indicator
    function updateSizeIndicator() {
        const sizeIndicator = document.getElementById('size-indicator');

        if (window.innerWidth < 992) {
            sizeIndicator.textContent = 'Current View: Mobile';
        } else {
            sizeIndicator.textContent = 'Current View: Desktop';
        }
    }

    window.addEventListener('resize', updateSizeIndicator);
    // Wait for DOM to be fully loaded
    document.addEventListener('DOMContentLoaded', function () {
        updateSizeIndicator();
    });

    // Close mobile menu when clicking on a link
    const mobileNavLinks = document.querySelectorAll('.mobile-nav a');
    mobileNavLinks.forEach(link => {
        link.addEventListener('click', toggleMobileMenu);
    });
});