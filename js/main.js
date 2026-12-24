const bg = document.querySelector(".parallax-bg");
const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

function updateParallax() {
    const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
    const progress = maxScroll > 0 ? window.scrollY / maxScroll : 0;  // 0 at top, 1 at bottom
    const extra = bg.offsetHeight - window.innerHeight;              // how far the image can move
    bg.style.transform = `translateY(${-progress * extra}px)`;
}

let ticking = false;
function onScroll() {
    if (!ticking) {
        requestAnimationFrame(() => {
            updateParallax();
            ticking = false;
        });
        ticking = true;
    }
}

if (!reduceMotion.matches) {
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", updateParallax);
    updateParallax();
}

document.querySelectorAll(".bubble-btn").forEach((btn) => {
    const video = btn.querySelector("video");
    const play = () => {
        video.currentTime = 0;
        video.play();
    };
    btn.addEventListener("mouseenter", play);
    btn.addEventListener("focus", play);   // for keyboard users
});