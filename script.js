const elements = document.querySelectorAll(
  ".hero-text, .hero-image, .section-title, .service-list article, .studio > div, .studio > p, .trust, .price-grid article, .contact"
);

const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add("show");
    }
  });
}, {
  threshold: 0.15
});

elements.forEach((el) => {
  el.classList.add("hidden");
  observer.observe(el);
});

window.addEventListener("scroll", () => {
  const navbar = document.querySelector(".navbar");

  if (window.scrollY > 40) {
    navbar.style.boxShadow = "0 8px 25px rgba(0,0,0,.08)";
  } else {
    navbar.style.boxShadow = "none";
  }
});

const heroImage = document.querySelector(".hero-image");

if (heroImage) {
  heroImage.addEventListener("mousemove", (e) => {
    const rect = heroImage.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;

    heroImage.style.transform = `
      perspective(900px)
      rotateX(${y * -4}deg)
      rotateY(${x * 4}deg)
      scale(.99)
    `;
  });

  heroImage.addEventListener("mouseleave", () => {
    heroImage.style.transform = "perspective(900px) rotateX(0) rotateY(0) scale(1)";
  });
}