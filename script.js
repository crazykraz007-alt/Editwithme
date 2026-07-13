/**
 * ARYAN SARRAF PORTFOLIO - JS INTERACTION & ANIMATION
 */

document.addEventListener("DOMContentLoaded", () => {
    // Initialize components
    initCustomCursor();
    initStickyHeader();
    initMobileNav();
    initPortfolioFilters();
    initVideoModal();
    initScrollReveal();
    initContactForm();
    initVideoPreviews();
});

/* ==========================================================================
   1. CUSTOM CURSOR TRAIL
   ========================================================================== */
function initCustomCursor() {
    const dot = document.querySelector(".cursor-dot");
    const outline = document.querySelector(".cursor-outline");

    if (!dot || !outline) return;

    // Track mouse coordinates
    let mouseX = 0;
    let mouseY = 0;
    let outlineX = 0;
    let outlineY = 0;

    // Show cursor on first movement
    let hasMoved = false;

    window.addEventListener("mousemove", (e) => {
        if (!hasMoved) {
            dot.style.opacity = 1;
            outline.style.opacity = 1;
            hasMoved = true;
        }
        mouseX = e.clientX;
        mouseY = e.clientY;

        // Position dot instantly
        dot.style.transform = `translate3d(${mouseX}px, ${mouseY}px, 0) translate(-50%, -50%)`;
    });

    // Animate outline with interpolation (lerp) for smooth trailing effect
    function animateOutline() {
        // Linear interpolation formula: current + (target - current) * speed
        outlineX += (mouseX - outlineX) * 0.15;
        outlineY += (mouseY - outlineY) * 0.15;

        outline.style.transform = `translate3d(${outlineX}px, ${outlineY}px, 0) translate(-50%, -50%)`;

        requestAnimationFrame(animateOutline);
    }
    requestAnimationFrame(animateOutline);

    // Add hover states for interactive elements
    const hoverElements = document.querySelectorAll(
        "a, button, select, input, textarea, .work-card, .hero-media-card, .play-btn-circle, .filter-btn"
    );

    hoverElements.forEach((el) => {
        el.addEventListener("mouseenter", () => {
            document.body.classList.add("cursor-hover");
        });
        el.addEventListener("mouseleave", () => {
            document.body.classList.remove("cursor-hover");
        });
    });

    // Hide default cursor when mouse leaves window
    document.addEventListener("mouseleave", () => {
        dot.style.opacity = 0;
        outline.style.opacity = 0;
        hasMoved = false;
    });
}

/* ==========================================================================
   2. STICKY HEADER & SCROLL INDICATOR
   ========================================================================== */
function initStickyHeader() {
    const header = document.querySelector(".header");
    const navLinks = document.querySelectorAll(".nav-link");
    const sections = document.querySelectorAll("section");

    window.addEventListener("scroll", () => {
        // Sticky Header toggle
        if (window.scrollY > 50) {
            header.classList.add("scrolled");
        } else {
            header.classList.remove("scrolled");
        }

        // Active Link Highlighting based on Scroll Position
        let currentSectionId = "";
        sections.forEach((section) => {
            const sectionTop = section.offsetTop - 150; // offset for header height
            const sectionHeight = section.clientHeight;
            if (window.scrollY >= sectionTop && window.scrollY < sectionTop + sectionHeight) {
                currentSectionId = section.getAttribute("id");
            }
        });

        navLinks.forEach((link) => {
            link.classList.remove("active");
            if (link.getAttribute("href") === `#${currentSectionId}`) {
                link.classList.add("active");
            }
        });
    });
}

/* ==========================================================================
   3. MOBILE NAVIGATION DRAWER
   ========================================================================== */
function initMobileNav() {
    const navToggle = document.querySelector(".mobile-nav-toggle");
    const navLinksContainer = document.querySelector(".nav-links");
    const navLinks = document.querySelectorAll(".nav-link");

    if (!navToggle || !navLinksContainer) return;

    navToggle.addEventListener("click", () => {
        navToggle.classList.toggle("active");
        navLinksContainer.classList.toggle("active");
        
        // Disable body scroll when menu is active
        document.body.style.overflow = navLinksContainer.classList.contains("active") ? "hidden" : "";
    });

    // Close menu when a link is clicked
    navLinks.forEach((link) => {
        link.addEventListener("click", () => {
            navToggle.classList.remove("active");
            navLinksContainer.classList.remove("active");
            document.body.style.overflow = "";
        });
    });
}

/* ==========================================================================
   4. PORTFOLIO FILTER SYSTEM
   ========================================================================== */
function initPortfolioFilters() {
    const filterButtons = document.querySelectorAll(".filter-btn");
    const workCards = document.querySelectorAll(".work-card");

    filterButtons.forEach((btn) => {
        btn.addEventListener("click", (e) => {
            // Remove active from all buttons
            filterButtons.forEach((b) => b.classList.remove("active"));
            // Add active to current
            e.currentTarget.classList.add("active");

            const filterValue = e.currentTarget.getAttribute("data-filter");

            workCards.forEach((card) => {
                const category = card.getAttribute("data-category");

                if (filterValue === "all" || category === filterValue) {
                    // Show animation
                    card.style.display = "block";
                    setTimeout(() => {
                        card.style.opacity = "1";
                        card.style.transform = "scale(1)";
                    }, 50);
                } else {
                    // Hide animation
                    card.style.opacity = "0";
                    card.style.transform = "scale(0.95)";
                    setTimeout(() => {
                        card.style.display = "none";
                    }, 400); // match transition speed in css
                }
            });
        });
    });
}

/* ==========================================================================
   5. VIDEO MODAL POPUP CONTROLLER
   ========================================================================== */
function getEmbedUrl(url) {
    if (!url) return "";
    
    // YouTube Shorts: https://youtube.com/shorts/RRL4fZtQ8qU?feature=share
    if (url.includes("youtube.com/shorts/") || url.includes("youtu.be/shorts/")) {
        const parts = url.split("/shorts/");
        if (parts.length > 1) {
            const videoId = parts[1].split("?")[0];
            return `https://www.youtube-nocookie.com/embed/${videoId}?autoplay=1&rel=0`;
        }
    }
    
    // YouTube short share URL: https://youtu.be/LGZPNGzwG60?si=Y8eUsL6c3MFbZsHr
    if (url.includes("youtu.be/")) {
        const parts = url.split("youtu.be/");
        if (parts.length > 1) {
            const videoId = parts[1].split("?")[0];
            return `https://www.youtube-nocookie.com/embed/${videoId}?autoplay=1&rel=0`;
        }
    }
    
    // YouTube standard URL: https://www.youtube.com/watch?v=...
    if (url.includes("youtube.com/watch")) {
        try {
            const urlObj = new URL(url);
            const videoId = urlObj.searchParams.get("v");
            if (videoId) {
                return `https://www.youtube-nocookie.com/embed/${videoId}?autoplay=1&rel=0`;
            }
        } catch (e) {
            const parts = url.split("v=");
            if (parts.length > 1) {
                const videoId = parts[1].split("&")[0];
                return `https://www.youtube-nocookie.com/embed/${videoId}?autoplay=1&rel=0`;
            }
        }
    }
    
    // Instagram Reel: https://www.instagram.com/reel/DYw6Iias0Q4/?...
    if (url.includes("instagram.com/reel/")) {
        const parts = url.split("instagram.com/reel/");
        if (parts.length > 1) {
            const reelId = parts[1].split("/")[0];
            return `https://www.instagram.com/reel/${reelId}/embed/`;
        }
    }

    // Instagram Post: https://www.instagram.com/p/ID/...
    if (url.includes("instagram.com/p/")) {
        const parts = url.split("instagram.com/p/");
        if (parts.length > 1) {
            const postId = parts[1].split("/")[0];
            return `https://www.instagram.com/p/${postId}/embed/`;
        }
    }

    return url;
}

function initVideoModal() {
    const modal = document.getElementById("video-modal");
    const modalPlayer = document.getElementById("modal-video-player");
    const modalTitle = document.getElementById("modal-project-title");
    const modalDesc = document.getElementById("modal-project-desc");
    const modalLink = document.getElementById("modal-project-link");
    const closeBtn = document.querySelector(".modal-close-btn");
    const backdrop = document.querySelector(".modal-backdrop");
    
    // Select all triggers for video playback
    const playButtons = document.querySelectorAll(".play-showreel-btn, .play-btn-circle");

    if (!modal || !modalPlayer) return;

    const iframeContainer = modal.querySelector(".video-iframe-container");

    // Open modal handler
    playButtons.forEach((btn) => {
        btn.addEventListener("click", (e) => {
            e.stopPropagation();
            
            // Get data attributes
            const videoSrc = btn.getAttribute("data-video-src");
            const title = btn.getAttribute("data-project-title") || "Showreel 2026";
            const desc = btn.getAttribute("data-project-desc") || "Cinematic showcase of custom motion graphics, color science grading, and rhythmic visual transitions.";

            // Remove any existing iframe
            const existingIframe = iframeContainer.querySelector("iframe");
            if (existingIframe) {
                existingIframe.remove();
            }

            if (videoSrc.startsWith("http://") || videoSrc.startsWith("https://")) {
                // YouTube embeds block file:// protocol referrers, throwing Error 153.
                // If running locally via file:// protocol, open in a new tab directly for a seamless experience.
                if (window.location.protocol === 'file:') {
                    window.open(videoSrc, '_blank', 'noopener,noreferrer');
                    return;
                }

                // External Hyperlink
                modalPlayer.style.display = "none";
                modalPlayer.src = "";
                
                const embedUrl = getEmbedUrl(videoSrc);
                const iframe = document.createElement("iframe");
                iframe.src = embedUrl;
                iframe.setAttribute("allow", "accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share");
                iframe.setAttribute("allowfullscreen", "true");
                iframe.setAttribute("referrerpolicy", "strict-origin-when-cross-origin");
                iframeContainer.appendChild(iframe);

                // Configure Watch Original button
                if (modalLink) {
                    modalLink.href = videoSrc;
                    modalLink.style.display = "inline-flex";
                }
            } else {
                // Local Video
                modalPlayer.style.display = "block";
                modalPlayer.src = videoSrc;
                modalPlayer.load();
                modalPlayer.play().catch(err => {
                    console.log("Video playback failed or was blocked:", err);
                });

                // Hide Watch Original button for local videos
                if (modalLink) {
                    modalLink.style.display = "none";
                    modalLink.href = "";
                }
            }

            modalTitle.textContent = title;
            modalDesc.textContent = desc;

            // Show modal
            modal.classList.add("active");
            modal.setAttribute("aria-hidden", "false");
            document.body.style.overflow = "hidden"; // disable body scrolling
        });
    });

    // Close modal function
    function closeModal() {
        modal.classList.remove("active");
        modal.setAttribute("aria-hidden", "true");
        document.body.style.overflow = ""; // enable scrolling
        
        // Pause and clear src to stop video playback instantly
        modalPlayer.pause();
        modalPlayer.src = "";

        // Remove iframe to stop external video playback
        const iframe = iframeContainer.querySelector("iframe");
        if (iframe) {
            iframe.remove();
        }
    }

    closeBtn.addEventListener("click", closeModal);
    backdrop.addEventListener("click", closeModal);
    
    // Close on Escape Key
    document.addEventListener("keydown", (e) => {
        if (e.key === "Escape" && modal.classList.contains("active")) {
            closeModal();
        }
    });
}

/* ==========================================================================
   6. REVEAL ON SCROLL (INTERSECTION OBSERVER)
   ========================================================================== */
function initScrollReveal() {
    const revealElements = document.querySelectorAll(".reveal-on-scroll");

    if ("IntersectionObserver" in window) {
        const observerOptions = {
            root: null, // viewport
            threshold: 0.1, // trigger when 10% element visible
            rootMargin: "0px 0px -50px 0px" // trigger slightly before entering viewport
        };

        const observer = new IntersectionObserver((entries) => {
            entries.forEach((entry) => {
                if (entry.isIntersecting) {
                    entry.target.classList.add("revealed");
                    // Once animated, no need to track it anymore
                    observer.unobserve(entry.target);
                }
            });
        }, observerOptions);

        revealElements.forEach((el) => observer.observe(el));
    } else {
        // Fallback for older browsers
        revealElements.forEach((el) => el.classList.add("revealed"));
    }
}

/* ==========================================================================
   7. CONTACT FORM SUBMISSION
   ========================================================================== */
function initContactForm() {
    const form = document.getElementById("contact-form");
    const statusMessage = document.getElementById("form-status");

    if (!form || !statusMessage) return;

    form.addEventListener("submit", (e) => {
        e.preventDefault();

        // Get submit button to show loading feedback
        const submitBtn = form.querySelector(".btn-submit");
        const originalBtnHTML = submitBtn.innerHTML;
        
        // Set loading state
        submitBtn.disabled = true;
        submitBtn.innerHTML = `
            <span>Sending...</span>
            <svg class="spinner-icon" xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" style="animation: spin 1s linear infinite;"><line x1="12" y1="2" x2="12" y2="6"></line><line x1="12" y1="18" x2="12" y2="22"></line><line x1="4.93" y1="4.93" x2="7.76" y2="7.76"></line><line x1="16.24" y1="16.24" x2="19.07" y2="19.07"></line><line x1="2" y1="12" x2="6" y2="12"></line><line x1="18" y1="12" x2="22" y2="12"></line><line x1="4.93" y1="19.07" x2="7.76" y2="16.24"></line><line x1="16.24" y1="7.76" x2="19.07" y2="4.93"></line></svg>
        `;

        // Adding CSS spinner animation inline if not in style.css
        if (!document.getElementById("spinner-animation-style")) {
            const style = document.createElement("style");
            style.id = "spinner-animation-style";
            style.innerHTML = "@keyframes spin { 100% { transform: rotate(360deg); } }";
            document.head.appendChild(style);
        }

        // Gather form data
        const formData = {
            name: document.getElementById("name").value,
            email: document.getElementById("email").value,
            projectType: document.getElementById("project-type").value,
            message: document.getElementById("message").value
        };

        // Web3Forms Submit URL
        const accessKey = "afb93aba-1779-4c99-ae89-ddcf9a201300"; 

        fetch("https://api.web3forms.com/submit", {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
                "Accept": "application/json"
            },
            body: JSON.stringify({
                access_key: accessKey,
                name: formData.name,
                email: formData.email,
                project_type: formData.projectType,
                message: formData.message,
                subject: `New Lead from Portfolio: ${formData.name}`
            })
        })
        .then(async (response) => {
            const json = await response.json();
            submitBtn.disabled = false;
            submitBtn.innerHTML = originalBtnHTML;

            if (response.status === 200) {
                // Show success status message
                statusMessage.textContent = `Thanks ${formData.name}! Your message was successfully sent. I will get in touch with you shortly.`;
                statusMessage.className = "form-status-message success";
                statusMessage.style.display = "block";
                form.reset();
            } else {
                // Show error status message
                statusMessage.textContent = json.message || "Failed to send message. Please try again.";
                statusMessage.className = "form-status-message error";
                statusMessage.style.display = "block";
            }
        })
        .catch((error) => {
            submitBtn.disabled = false;
            submitBtn.innerHTML = originalBtnHTML;
            statusMessage.textContent = "Network error. Please check your internet connection.";
            statusMessage.className = "form-status-message error";
            statusMessage.style.display = "block";
            console.error("Submission error:", error);
        })
        .finally(() => {
            // Hide message after 6 seconds if it was successful
            if (statusMessage.classList.contains("success")) {
                setTimeout(() => {
                    statusMessage.style.display = "none";
                    statusMessage.className = "form-status-message";
                }, 6000);
            }
        });
    });
}

/* ==========================================================================
   8. VIDEO HOVER PREVIEWS
   ========================================================================== */
function initVideoPreviews() {
    const workCards = document.querySelectorAll(".work-card");
    workCards.forEach(card => {
        const video = card.querySelector(".work-video-preview");
        if (!video) return;
        
        card.addEventListener("mouseenter", () => {
            video.play().catch(err => {
                console.log("Hover video preview play blocked by browser autoplay policy:", err);
            });
        });
        
        card.addEventListener("mouseleave", () => {
            video.pause();
            video.currentTime = 0;
        });
    });
}

