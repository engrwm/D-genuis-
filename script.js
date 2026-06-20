document.addEventListener("DOMContentLoaded", () => {
    
    // Toggle Mobile Navigation Menu
    const hamburger = document.getElementById("hamburger");
    const navLinks = document.getElementById("navLinks");

    hamburger.addEventListener("click", () => {
        navLinks.classList.toggle("active");
    });

    // Animated Statistics Counter
    const counters = document.querySelectorAll(".counter");
    
    const startCounters = () => {
        counters.forEach(counter => {
            const updateCount = () => {
                const target = +counter.getAttribute("data-target");
                const count = +counter.innerText;
                
                // Speed calculation base
                const speed = target / 50; 

                if (count < target) {
                    counter.innerText = Math.ceil(count + speed);
                    setTimeout(updateCount, 30);
                } else {
                    counter.innerText = target;
                }
            };
            updateCount();
        });
    };

    // Trigger counter when section is scrolled into view (Intersection Observer)
    const statsSection = document.querySelector(".stats-section");
    const observer = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if(entry.isIntersecting) {
                startCounters();
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.5 });

    observer.observe(statsSection);

    // Dynamic Form Validation & Feedback
    const form = document.getElementById("admissionForm");
    const feedback = document.getElementById("formFeedback");

    form.addEventListener("submit", (e) => {
        e.preventDefault(); // Stop standard page reload
        
        const parentName = document.getElementById("parentName").value;
        const level = document.getElementById("level").value;

        // Simulate submission
        feedback.style.color = "green";
        feedback.innerText = `Thank you, ${parentName}! Our ${level} admissions head will contact you shortly.`;
        
        // Reset the form field inputs
        form.reset();
    });
});
function flipPage(pageNumber) {
    const page = document.getElementById(`page${pageNumber}`);
    
    if (!page.classList.contains("flipped")) {
        // Flip forward
        page.classList.add("flipped");
        
        // Push z-index lower down down instantly after flip finishes to avoid blocking underlying active pages
        setTimeout(() => {
            if(pageNumber === 1) page.style.zIndex = 1;
            if(pageNumber === 2) page.style.zIndex = 2;
        }, 300);
    } else {
        // Flip backward (Unflip)
        page.classList.remove("flipped");
        
        // Re-raise z-index priority safely
        setTimeout(() => {
            if(pageNumber === 1) page.style.zIndex = 3;
            if(pageNumber === 2) page.style.zIndex = 2;
        }, 100);
    }
}
