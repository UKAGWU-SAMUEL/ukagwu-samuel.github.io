// UKAGWU. SCROLL REVEAL ANIMATIONS

document.addEventListener("DOMContentLoaded", () => {
    const revealElements = document.querySelectorAll(
        ".section, .interest-card, .project-card, .cert-card, .contact-card, .about-card, .learning-card"
    );

    if (
        window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
        return;
    }

    revealElements.forEach((element) => {
        element.classList.add("reveal");
    });

    const observer = new IntersectionObserver(
        (entries, observer) => {
            entries.forEach((entry) => {
                if (entry.isIntersecting) {
                    entry.target.classList.add("revealed");
                    observer.unobserve(entry.target);
                }
            });
        },
        {
            threshold: 0.12
        }
    );

    revealElements.forEach((element) => {
        observer.observe(element);
    });
});

/* HERO TYPEWRITER ANIMATION */

document.addEventListener("DOMContentLoaded", () => {

    const typingElement = document.getElementById("typing-text");

    if (!typingElement) return;

    const words = [
        "Cybersecurity Learner.",
        "Computer Science Student.",
        "Aspiring Digital Forensics Researcher."
    ];

    let wordIndex = 0;
    let characterIndex = 0;
    let deleting = false;
    let timeout;

    function typeEffect() {

        if (document.hidden) return;

        const currentWord = words[wordIndex];

        if (deleting) {
            characterIndex--;
        } else {
            characterIndex++;
        }

        typingElement.textContent =
            currentWord.substring(0, characterIndex);

        let speed = deleting ? 45 : 85;

        if (!deleting && characterIndex === currentWord.length) {
            speed = 1800;
            deleting = true;
        } else if (deleting && characterIndex === 0) {
            deleting = false;
            wordIndex = (wordIndex + 1) % words.length;
            speed = 400;
        }

        timeout = setTimeout(typeEffect, speed);
    }

    document.addEventListener("visibilitychange", () => {

        clearTimeout(timeout);

        if (!document.hidden) {
            timeout = setTimeout(typeEffect, 300);
        }

    });

    typeEffect();

});
/* SCROLL PROGRESS INDICATOR */

document.addEventListener("DOMContentLoaded", () => {

    const progressBar = document.getElementById("scrollProgress");

    if (!progressBar) return;

    function updateScrollProgress() {

        const scrollTop = window.scrollY;

        const scrollHeight =
            document.documentElement.scrollHeight - window.innerHeight;

        const progress =
            scrollHeight > 0 ? (scrollTop / scrollHeight) * 100 : 0;

        progressBar.style.width = progress + "%";
    }

    window.addEventListener("scroll", updateScrollProgress, {
        passive: true
    });

    window.addEventListener("resize", updateScrollProgress);

    updateScrollProgress();

});