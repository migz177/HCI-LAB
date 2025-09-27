const carousels = document.querySelectorAll('.track');

carousels.forEach(carousel => {
    const carouselInner = carousel.querySelector(". div");
    const carouselContent = Array.from (carouselInner.children);

    carouselContent.forEach(item => {
        const duplicatedItem = item.cloneNode (true);
        carouselInner.appendChild(duplicatedItem);
        carouselInner.style.animation = "move 12s linear infinite";

    });
});