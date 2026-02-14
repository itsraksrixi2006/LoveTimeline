const containers = document.querySelectorAll('.container');

window.addEventListener('scroll', () => {
    containers.forEach(container => {
        const position = container.getBoundingClientRect().top;
        const screenHeight = window.innerHeight;

        if (position < screenHeight - 100) {
            container.style.opacity = "1";
            container.style.transform = "translateY(0)";
        }
    });
});

containers.forEach(container => {
    container.style.opacity = "0";
    container.style.transform = "translateY(50px)";
    container.style.transition = "all 0.6s ease";
});
