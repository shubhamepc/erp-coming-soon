document.addEventListener('DOMContentLoaded', () => {
    const progressBar = document.getElementById('progress');
    const orbs = document.querySelectorAll('.ai-orb, .ai-orb-2');

    // Smooth subtle movement on mouse move
    document.addEventListener('mousemove', (e) => {
        const moveX = (e.clientX - window.innerWidth / 2) / 20;
        const moveY = (e.clientY - window.innerHeight / 2) / 20;
        
        orbs.forEach((orb, index) => {
            const factor = (index + 1) * 0.5;
            orb.style.transform = `translate(${moveX * factor}px, ${moveY * factor}px)`;
        });
    });

    // Animate Progress Bar on Load
    setTimeout(() => {
        if (progressBar) {
            progressBar.style.width = '70%'; // Set initial progress
        }
    }, 800);
});
