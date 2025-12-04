gsap.registerPlugin(ScrollTrigger);

gsap.to(".carousel-container", {
  x: () => `-${document.querySelector(".carousel-container").scrollWidth - window.innerWidth}px`,
  ease: "none",
  scrollTrigger: {
    trigger: ".carousel-section",
    start: "top top",
    end: () => `+=${document.querySelector(".carousel-container").scrollWidth}`,
    scrub: true,
    pin: true, // keeps section pinned while scrolling
  }
});
