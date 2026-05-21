/* * ANIMATION LOGIC:
 * Using the IntersectionObserver API to detect when an element enters the viewport.
 * This is more performance-efficient than traditional scroll event listeners.
 */
// Configures optimization rules: run tracking routines as soon as 10% of items break screen horizons
const observerOptions = { threshold: 0.1 };

// Spawns native background visibility listeners running asynchronously outside main interface thread loops
const observer = new IntersectionObserver((entries) => {
    // Cycles through all registered tracking element items continuously inside loop passes
    entries.forEach(entry => {
        // Condition checking: did tracking target components physically float inside current viewing lines?
        if (entry.isIntersecting) {
            // Adds operational activation class trigger straight to DOM node target to execute CSS scroll reveal animations
            entry.target.classList.add('active'); 
            // PERFORMANCE OPTIMIZATION: Hides target from tracking queue once fired so mobile browsers save processor resources
            observer.unobserve(entry.target);     
        }
    });
}, observerOptions);

// Gathers active animation target nodes into grouped arrays using explicit class hooks
const animatedElements = document.querySelectorAll('.dest-card, .booking-concierge, .hero-content');
// Passes gathered structural nodes directly into observation routines via short array execution loops
animatedElements.forEach(el => observer.observe(el));

/* * BOOKING PORTAL LOGIC:
 * Handles the submission process for the booking form.
 */
// Encapsulates form-handling functional operations inside isolated clean structural code functions
const setupBookingInteraction = () => {
    // References primary application form block node directly out of running HTML files
    const form = document.querySelector('.booking-form');
    // References targeted form execution button component precisely inside container bounds
    const btn = form.querySelector('.booking-submit-btn');

    // Hooks in active user action monitoring system intercepting submit transactions directly upon execution
    form.addEventListener('submit', (e) => {
        // Prevent default form behavior (page reload) to keep the user experience seamless
        e.preventDefault(); 
        
        // UI Feedback: Change button text to inform the user that their data is being processed
        btn.innerText = "SENDING REQUEST...";
        // UX Enhancement: Swaps mouse design states into waiting icons to confirm processes are tracking
        btn.style.cursor = "wait";
        
        // Preventive measure: Disable button to stop the user from submitting multiple times
        btn.disabled = true; 
        
        // Simulating a backend response (e.g., waiting for a server connection)
        setTimeout(() => {
            // Confirm the process is complete with a change in color and text
            btn.innerText = "REQUEST RECEIVED!";
            // Switches plate backgrounds to deep green to instantly build maximum transaction security confidence
            btn.style.background = "#4caf50";
            // Confirms clear typography visibility contrasts within success states
            btn.style.color = "#fff";
        }, 1200); // Delays execution map by 1.2 seconds to seamlessly simulate external asynchronous network operations
    });
};

// Halts execution tracks completely until browser engine completely processes all primary HTML layouts safely first
document.addEventListener("DOMContentLoaded", setupBookingInteraction);