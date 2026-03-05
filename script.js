// Register GSAP plugins
gsap.registerPlugin(ScrollTrigger);

// Initialize animations once the DOM is loaded
document.addEventListener('DOMContentLoaded', () => {

    // --- Hero Animations ---
    const heroTimeline = gsap.timeline();

    // Animate text reveal in hero
    heroTimeline.fromTo('.reveal-text',
        { y: 50, opacity: 0 },
        {
            y: 0,
            opacity: 1,
            duration: 1.2,
            stagger: 0.2,
            ease: "power3.out",
            delay: 0.2
        }
    );

    // Parallax effect for the hero background
    gsap.to('.hero-bg img', {
        y: '20%',
        ease: "none",
        scrollTrigger: {
            trigger: '.hero',
            start: 'top top',
            end: 'bottom top',
            scrub: true
        }
    });

    // --- Scroll Reveal Animations ---

    // Stamp reveals (About & Token sections)
    const stampElements = document.querySelectorAll('.stamp-reveal');
    stampElements.forEach(el => {
        gsap.fromTo(el,
            { y: 80, opacity: 0 },
            {
                y: 0,
                opacity: 1,
                duration: 1.2,
                ease: "power3.out",
                scrollTrigger: {
                    trigger: el,
                    start: "top 85%",
                    toggleActions: "play none none reverse"
                }
            }
        );
    });

    // --- Philosophy Section Parallax & Highlighting ---

    const philStatements = document.querySelectorAll('.phil-statement');

    philStatements.forEach(stmt => {
        // Parallax scroll effect
        const speed = stmt.getAttribute('data-speed') || 1;
        gsap.to(stmt, {
            y: () => (1 - speed) * -100, // Slight offset based on speed
            ease: "none",
            scrollTrigger: {
                trigger: '.philosophy',
                start: 'top bottom',
                end: 'bottom top',
                scrub: true
            }
        });

        // Highlight effect when in center of screen
        ScrollTrigger.create({
            trigger: stmt,
            start: "top 60%",
            end: "bottom 40%",
            toggleClass: "is-active",
        });
    });

    // --- Interactive Elements ---

    // Copy to clipboard functionality
    const copyBtn = document.getElementById('copy-btn');
    const contractAddress = document.getElementById('contract-address');

    if (copyBtn && contractAddress) {
        copyBtn.addEventListener('click', async () => {
            try {
                // Remove formatting/spaces to just get raw text
                const textToCopy = contractAddress.textContent.trim();

                // Try modern clipboard API first
                if (navigator.clipboard) {
                    await navigator.clipboard.writeText(textToCopy);
                } else {
                    // Fallback for older browsers
                    const textArea = document.createElement("textarea");
                    textArea.value = textToCopy;
                    document.body.appendChild(textArea);
                    textArea.select();
                    document.execCommand("copy");
                    document.body.removeChild(textArea);
                }

                // UI Feedback
                const originalText = copyBtn.querySelector('.copy-text').textContent;
                copyBtn.classList.add('copied');
                copyBtn.querySelector('.copy-text').textContent = 'COPIED!';

                // Reset button after 2 seconds
                setTimeout(() => {
                    copyBtn.classList.remove('copied');
                    copyBtn.querySelector('.copy-text').textContent = originalText;
                }, 2000);

            } catch (err) {
                console.error('Failed to copy text: ', err);
                copyBtn.querySelector('.copy-text').textContent = 'FAILED';
                setTimeout(() => {
                    copyBtn.querySelector('.copy-text').textContent = 'COPY';
                }, 2000);
            }
        });
    }
});
