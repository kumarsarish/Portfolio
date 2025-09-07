// Scroll-down button functionality
const scrollDownBtn = document.querySelector('.scroll-down');
const sections = ['home', 'about', 'skills', 'projects', 'internship', 'certifications', 'contacts']; // Added 'internship'
let currentSectionIndex = 0;

// Function to get current visible section
function getCurrentSection() {
    const scrollPosition = window.scrollY + (window.innerHeight / 3);

    for (let i = sections.length - 1; i >= 0; i--) {
        const section = document.getElementById(sections[i]);
        if (section && scrollPosition >= section.offsetTop) {
            return i;
        }
    }
    return 0;
}

if (scrollDownBtn) {
    scrollDownBtn.addEventListener('click', function() {
        currentSectionIndex = getCurrentSection();
        let nextSectionIndex = (currentSectionIndex + 1) % sections.length;
        const nextSection = document.getElementById(sections[nextSectionIndex]);

        if (nextSection) {
            nextSection.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });

            // Update URL without page reload
            history.pushState(null, null, `#${sections[nextSectionIndex]}`);
        }
    });
}

// Video elements
const video1 = document.getElementById('projectVideo1');
const video2 = document.getElementById('projectVideo2');
const video3 = document.getElementById('projectVideo3');

// Sidebar elements
const sideBar = document.querySelector('.sidebar');
const menu = document.querySelector('.menu-icon');
const closeIcon = document.querySelector('.close-icon');
const hoverSigns = document.querySelectorAll('.hover-sign');
const navLinks = document.querySelectorAll('header ul li a, .sidebar ul li a');

const videoList = [video1, video2, video3].filter(video => video !== null);

// Certification Carousel elements
const carouselContainer = document.querySelector('.carousel-container');
const carouselTrack = document.querySelector('.carousel-track');
const prevButton = document.querySelector('.carousel-button.prev');
const nextButton = document.querySelector('.carousel-button.next');
const carouselDotsContainer = document.querySelector('.carousel-dots');
let certificationCards = []; // To be populated later
let cardWidth = 0;
let cardsPerView = 1;
let currentIndex = 0;

// DOMContentLoaded event handler
document.addEventListener('DOMContentLoaded', function() {
    // 3D Sphere Generation
    const sphereElement = document.getElementById('sphere'); // Target only the ID'd element
    if (sphereElement) {
        const lines = [];
        for (let i = 0; i < 180; i += 9) {
            lines.push(`<div class="line" style="transform: rotateY(${i}deg)"></div>`);
        }
        sphereElement.innerHTML = lines.join("");
    }


    // Animation performance optimization
    const circles = document.querySelectorAll('.circle');
    const sphereElements = document.querySelectorAll('.sphere, .line'); // includes .line from generated sphere

    // Pause animation when tab is not visible
    document.addEventListener('visibilitychange', () => {
        [...circles, ...sphereElements].forEach(el => {
            if (document.hidden) {
                el.style.animationPlayState = 'paused';
            } else {
                el.style.animationPlayState = 'running';
            }
        });
    });

    // Reduce motion for accessibility
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
    if (reduceMotion.matches) {
        circles.forEach(circle => {
            circle.style.animation = 'none';
            circle.style.opacity = '0.6';
        });

        sphereElements.forEach(el => {
            el.style.animation = 'none';
        });
    }

    // Initialize the certifications carousel
    initializeCarousel();

    // Initialize Internship carousel (center click effect)
    setupInternshipCarousel();

    // Wire up Internship view buttons (opens image in new tab for now)
    document.querySelectorAll('.internship-section .view-btn').forEach((btn) => {
      btn.addEventListener('click', (e) => {
        const item = e.currentTarget.closest('.internship-carousel__item');
        const img = item?.querySelector('img');
        if (img && img.src) {
          window.open(img.src, '_blank');
        }
      });
    });

    // Reset internship selection when section leaves viewport
    const internshipSection = document.getElementById('internship');
    const internRadios = document.querySelectorAll('#internship .carousel--internship > input[name="intern-slides"]');
    const resetInternship = () => {
      internRadios.forEach(r => r.checked = false);
    };
    if (internshipSection) {
      const io = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
          if (!entry.isIntersecting) {
            resetInternship();
          }
        });
      }, { threshold: 0.1 });
      io.observe(internshipSection);
    }

    // Also reset when navigating via header/sidebar links
    document.querySelectorAll('header a[href^="#"], .sidebar a[href^="#"]').forEach(a => {
      a.addEventListener('click', () => {
        // Slight delay to allow scroll to start
        setTimeout(resetInternship, 150);
      });
    });
});

// Video hover functionality
if (hoverSigns && hoverSigns.length > 0) {
    videoList.forEach(function(video, index) {
        if (index < hoverSigns.length) {
            const hoverSign = hoverSigns[index];

            if (video && hoverSign) {
                video.addEventListener("mouseover", function() {
                    video.play().catch(e => console.log('Video play error:', e));
                    hoverSign.classList.add("active");
                });

                video.addEventListener("mouseout", function() {
                    video.pause();
                    hoverSign.classList.remove("active");
                });
            }
        }
    });
}

// Sidebar toggle functionality
if (menu) {
    menu.addEventListener("click", function(e) {
        e.stopPropagation();
        if (sideBar) {
            sideBar.classList.remove("close-sidebar");
            sideBar.classList.add("open-sidebar");
        }
    });
}

if (closeIcon) {
    closeIcon.addEventListener("click", function(e) {
        e.stopPropagation();
        if (sideBar) {
            sideBar.classList.remove("open-sidebar");
            sideBar.classList.add("close-sidebar");
        }
    });
}

// Improved smooth scrolling for navigation links
navLinks.forEach(link => {
    link.addEventListener('click', function(e) {
        const targetId = this.getAttribute('href');

        if (targetId && targetId.startsWith('#')) {
            e.preventDefault();

            if (sideBar && sideBar.classList.contains("open-sidebar")) {
                sideBar.classList.remove("open-sidebar");
                sideBar.classList.add("close-sidebar");
            }

            const targetSection = document.querySelector(targetId);
            if (targetSection) {
                targetSection.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });

                history.pushState(null, null, targetId);
            }
        }
    });
});

// Close sidebar when clicking outside
document.addEventListener('click', function(e) {
    if (sideBar && sideBar.classList.contains('open-sidebar') && menu) {
        if (!sideBar.contains(e.target) && e.target !== menu && !menu.contains(e.target)) {
            sideBar.classList.remove("open-sidebar");
            sideBar.classList.add("close-sidebar");
        }
    }
});

// Contact Form Submission
const contactForm = document.getElementById('contactForm');
if (contactForm) {
    contactForm.addEventListener('submit', function(e) {
        e.preventDefault();

        const formStatus = document.getElementById('formStatus');
        const submitButton = contactForm.querySelector('button[type="submit"]');

        if (!formStatus || !submitButton) return;

        const originalButtonText = submitButton.innerHTML;
        submitButton.innerHTML = 'Sending... <i class="bx bx-loader-alt bx-spin"></i>';
        submitButton.disabled = true;

        formStatus.textContent = '';
        formStatus.style.color = '';
        formStatus.className = 'form-status';

        const formData = {
            name: document.getElementById('fullName')?.value.trim() || '',
            email: document.getElementById('email')?.value.trim() || '',
            message: document.getElementById('message')?.value.trim() || '',
            _subject: 'New Message From Portfolio Website',
            _template: 'box',
            _captcha: 'false',
            _replyto: document.getElementById('email')?.value.trim() || '',
            _honey: ''
        };

        if (!formData.name || !formData.email || !formData.message) {
            formStatus.textContent = 'Please fill in all fields';
            formStatus.style.color = '#F44336';
            submitButton.innerHTML = originalButtonText;
            submitButton.disabled = false;
            return;
        }

        fetch('https://formsubmit.co/ajax/kumarsarish16@gmail.com', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    'Accept': 'application/json'
                },
                body: JSON.stringify(formData)
            })
            .then(response => {
                if (!response.ok) throw new Error('Network response was not ok');
                return response.json();
            })
            .then(data => {
                formStatus.textContent = '✅ Message sent successfully! I will reply soon.';
                formStatus.style.color = '#ffffff';
                formStatus.classList.add('success');
                contactForm.reset();
            })
            .catch(error => {
                console.error('Error:', error);
                formStatus.textContent = '⚠️ Failed to send message. Please email me directly at kumarsarish16@gmail.com';
                formStatus.style.color = '#F44336';
                formStatus.classList.add('error');
            })
            .finally(() => {
                submitButton.innerHTML = originalButtonText;
                submitButton.disabled = false;

                if (formStatus.classList.contains('error')) {
                    formStatus.scrollIntoView({
                        behavior: 'smooth',
                        block: 'nearest'
                    });
                }
            });
    });
}

// Resume button functionality
const resumeBtn = document.querySelector('.resume-btn');
if (resumeBtn) {
    resumeBtn.addEventListener('click', function(e) {
        e.preventDefault();
        downloadResume();
    });
}

function downloadResume() {
    const link = document.createElement('a');
    link.href = 'https://drive.google.com/uc?export=download&id=1PZdpxqN3JCQg6xVRNH8p2mb1NMKK5u3k';
    link.download = 'Kumar-Sarish-Resume.pdf';

    const button = document.querySelector('.resume-btn');
    if (button) {
        const originalText = button.innerHTML;
        button.innerHTML = '<i class="bx bx-loader-alt bx-spin"></i> Preparing download...';

        setTimeout(() => {
            button.innerHTML = originalText;
        }, 2000);
    }

    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
}

// Scroll reveal animations
function revealOnScroll() {
    const elements = document.querySelectorAll('.autoDisplay, .fadein-left, .autoBlur');

    elements.forEach(element => {
        const elementPosition = element.getBoundingClientRect().top;
        const screenPosition = window.innerHeight / 1.3;

        if (elementPosition < screenPosition) {
            if (element.classList.contains('autoDisplay')) {
                element.style.opacity = '1';
                element.style.transform = 'translateY(0)';
            }
            if (element.classList.contains('fadein-left')) {
                element.style.opacity = '1';
                element.style.transform = 'translateX(0)';
            }
            if (element.classList.contains('autoBlur')) {
                element.style.filter = 'blur(0)';
            }
        }
    });
}

// Initialize scroll reveal
window.addEventListener('scroll', revealOnScroll);
window.addEventListener('load', revealOnScroll);

// Additional optimization for sphere animation
window.addEventListener('resize', function() {
    const sphere = document.getElementById('sphere');
    if (sphere) {
        // This resize listener for sphere might not be needed if sphere CSS handles responsiveness
        // based on percentage or viewport units. This line sets fixed size, which might override.
        // If your CSS handles this, you can remove this JS part.
        // sphere.style.width = '70%';
        // sphere.style.height = '70%';
    }
});

// Internship carousel logic (click to center)
function setupInternshipCarousel() {
  const list = document.querySelector('.internship-carousel__list');
  const items = Array.from(document.querySelectorAll('.internship-carousel__item'));
  if (!list || items.length === 0) return;

  list.addEventListener('click', (event) => {
    const newActive = event.target.closest('.internship-carousel__item');
    if (!newActive) return;
    updatePositions(newActive);
  });

  function updatePositions(newActive) {
    const newActivePos = parseInt(newActive.dataset.pos, 10);
    const current = items.find((el) => parseInt(el.dataset.pos, 10) === 0);
    const prev = items.find((el) => parseInt(el.dataset.pos, 10) === -1);
    const next = items.find((el) => parseInt(el.dataset.pos, 10) === 1);
    const first = items.find((el) => parseInt(el.dataset.pos, 10) === -2);
    const last = items.find((el) => parseInt(el.dataset.pos, 10) === 2);

    [current, prev, next, first, last].forEach((item) => {
      if (!item) return;
      const itemPos = parseInt(item.dataset.pos, 10);
      item.dataset.pos = getPos(itemPos, newActivePos);
    });
  }

  function getPos(current, active) {
    const diff = current - active;
    if (Math.abs(current - active) > 2) {
      return -current;
    }
    return diff;
  }
}

// Certification Carousel Initialization and Logic
function initializeCarousel() {
    certificationCards = Array.from(document.querySelectorAll('.certification-card'));

    if (certificationCards.length === 0 || !carouselTrack || !carouselContainer) {
        console.warn("Certifications carousel elements not found or no cards.");
        // Continue to set up internship carousel even if certifications are missing
    }

    // Calculate cards per view based on container and card width
    function calculateCardsPerView() {
        if (certificationCards.length > 0) {
            // Get actual computed style for gap and card width
            const cardStyle = getComputedStyle(certificationCards[0]);
            const trackStyle = getComputedStyle(carouselTrack);
            const gap = parseFloat(trackStyle.gap) || 0;
            const cardActualWidth = certificationCards[0].offsetWidth; // Includes padding/border

            cardWidth = cardActualWidth + gap; // Card width + gap for sliding

            const containerWidth = carouselContainer.offsetWidth;
            cardsPerView = Math.floor(containerWidth / cardWidth);
            if (cardsPerView < 1) cardsPerView = 1; // Ensure at least 1 card per view
        }
        // Regenerate dots and update carousel when cards per view changes (e.g., on resize)
        generateDots();
        updateCarousel(); // Ensure carousel position is correct after resize
    }

    calculateCardsPerView(); // Initial calculation
    window.addEventListener('resize', calculateCardsPerView); // Recalculate on resize

    // Event listeners for buttons
    if (prevButton) {
        prevButton.addEventListener('click', () => {
            currentIndex = Math.max(0, currentIndex - cardsPerView);
            updateCarousel();
        });
    }
    if (nextButton) {
        currentIndex = Math.min(certificationCards.length - cardsPerView, currentIndex + cardsPerView);
        nextButton.addEventListener('click', () => {
            // Ensure we don't go past the last possible view
            const maxIndex = certificationCards.length - cardsPerView;
            currentIndex = Math.min(maxIndex, currentIndex + cardsPerView);
            updateCarousel();
        });
    }
}

function generateDots() {
    if (!carouselDotsContainer) return;
    carouselDotsContainer.innerHTML = ''; // Clear existing dots

    // Calculate total dots based on cardsPerView and total cards
    const totalDots = Math.ceil(certificationCards.length / cardsPerView);

    for (let i = 0; i < totalDots; i++) {
        const dot = document.createElement('span');
        dot.classList.add('dot');
        dot.addEventListener('click', () => {
            // Set current index to the start of the card group for this dot
            currentIndex = i * cardsPerView;
            // Ensure currentIndex doesn't exceed the max possible index
            currentIndex = Math.min(currentIndex, certificationCards.length - cardsPerView);
            currentIndex = Math.max(0, currentIndex); // Ensure it's not negative
            updateCarousel();
        });
        carouselDotsContainer.appendChild(dot);
    }
}

function updateDots() {
    const dots = document.querySelectorAll('.carousel-dots .dot');
    dots.forEach((dot, index) => {
        dot.classList.remove('active');
        const dotStartCardIndex = index * cardsPerView;

        // Determine if the current carousel position makes this dot active
        // This logic makes the dot active if the current view starts at or is past the dot's start index,
        // but hasn't yet reached the next dot's start index.
        if (currentIndex >= dotStartCardIndex && currentIndex < dotStartCardIndex + cardsPerView) {
            dot.classList.add('active');
        }
        // Special case for the last dot: if we are at the very end of the carousel
        else if (index === dots.length - 1 && currentIndex === certificationCards.length - cardsPerView && cardsPerView > 0) {
            dot.classList.add('active');
        }
    });
    // Fallback if no active dot is found (can happen during precise resizes)
    if (dots.length > 0 && !document.querySelector('.carousel-dots .dot.active')) {
        const activeDotIndex = Math.floor(currentIndex / cardsPerView);
        if (dots[activeDotIndex]) {
            dots[activeDotIndex].classList.add('active');
        } else if (dots[dots.length - 1] && currentIndex >= (dots.length - 1) * cardsPerView) { // Ensure last dot is active if we're past its start
            dots[dots.length - 1].classList.add('active');
        }
    }
}


function updateButtonStates() {
    if (prevButton) {
        prevButton.disabled = currentIndex === 0;
        prevButton.style.opacity = currentIndex === 0 ? '0.5' : '1';
        prevButton.style.cursor = currentIndex === 0 ? 'not-allowed' : 'pointer';
    }
    if (nextButton) {
        const maxIndex = certificationCards.length - cardsPerView;
        nextButton.disabled = currentIndex >= maxIndex;
        nextButton.style.opacity = currentIndex >= maxIndex ? '0.5' : '1';
        nextButton.style.cursor = currentIndex >= maxIndex ? 'not-allowed' : 'pointer';
    }
}

function updateCarousel() {
    if (!carouselTrack || cardWidth === 0) return; // Ensure cardWidth is calculated

    const offset = -currentIndex * cardWidth;
    carouselTrack.style.transform = `translateX(${offset}px)`;

    updateDots();
    updateButtonStates();
}