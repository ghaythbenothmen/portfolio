function initTiltData() {
    const cards = document.querySelectorAll('.project-card, .skill-category, .contact-card, .stat-card');

    cards.forEach(card => {
        // Init properties
        card.style.transition = 'transform 0.1s ease-out, box-shadow 0.2s ease';
        card.style.transformStyle = 'preserve-3d';
        card.style.perspective = '1000px';

        card.addEventListener('mousemove', (e) => {
            const rect = card.getBoundingClientRect();
            // Calculate center
            const centerX = rect.left + rect.width / 2;
            const centerY = rect.top + rect.height / 2;

            // Calculate mouse position relative to center
            const mouseX = e.clientX - centerX;
            const mouseY = e.clientY - centerY;

            // Calculate rotation (max rotation 10deg)
            const rotateX = -1 * (mouseY / (rect.height / 2)) * 10;
            const rotateY = (mouseX / (rect.width / 2)) * 10;

            card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale(1.02)`;
        });

        card.addEventListener('mouseleave', () => {
            // Reset transformation
            card.style.transform = 'perspective(1000px) rotateX(0) rotateY(0) scale(1)';
            card.style.transition = 'transform 0.5s ease-out, box-shadow 0.2s ease';
        });

        card.addEventListener('mouseenter', () => {
            card.style.transition = 'transform 0.1s ease-out, box-shadow 0.2s ease';
        });
    });
}

const tiltStyles = `
.project-card, .skill-category, .contact-card, .stat-card {
    will-change: transform;
    transform-style: preserve-3d;
}
.project-card > *, .skill-category > *, .contact-card > *, .stat-card > * {
    transform: translateZ(20px);
}
`;

// Append styles for 3d depth of internal elements
const styleSheet = document.createElement("style");
styleSheet.innerText = tiltStyles;
document.head.appendChild(styleSheet);

// Call function on load
window.addEventListener('load', initTiltData);
