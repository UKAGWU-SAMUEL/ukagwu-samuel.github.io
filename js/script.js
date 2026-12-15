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