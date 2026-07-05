// =========================
// CONTACT FORM SUBMISSION
// =========================

const form = document.querySelector(".contact-form");
const successMessage = document.getElementById("success-message");

if (form) {
  form.addEventListener("submit", async (e) => {
    e.preventDefault();

    const submitBtn = form.querySelector("button");
    const originalText = submitBtn.innerHTML;

    submitBtn.disabled = true;
    submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Sending...';

    try {
      const response = await fetch(form.action, {
        method: form.method,
        body: new FormData(form),
        headers: {
          Accept: "application/json",
        },
      });

      if (response.ok) {
        successMessage.style.display = "block";
        successMessage.style.opacity = "0";

        setTimeout(() => {
          successMessage.style.transition = "0.5s";
          successMessage.style.opacity = "1";
        }, 100);

        form.reset();

        setTimeout(() => {
          successMessage.style.display = "none";
        }, 5000);
      } else {
        alert("Oops! There was a problem submitting your form.");
      }
    } catch (error) {
      alert("Network Error! Please try again.");
    }

    submitBtn.disabled = false;
    submitBtn.innerHTML = originalText;
  });
}

// =========================
// SCROLL ANIMATION
// =========================

const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        const delay = entry.target.dataset.delay || 0;

        setTimeout(() => {
          entry.target.style.opacity = "1";
          entry.target.style.transform = "translateY(0)";
        }, delay);

        observer.unobserve(entry.target);
      }
    });
  },
  {
    threshold: 0.15,
  }
);

document
  .querySelectorAll(".animate, .skill")
  .forEach((el) => observer.observe(el));

// =========================
// SMOOTH SCROLL
// =========================

document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
  anchor.addEventListener("click", function (e) {
    const target = document.querySelector(this.getAttribute("href"));

    if (target) {
      e.preventDefault();

      target.scrollIntoView({
        behavior: "smooth",
      });
    }
  });
});

// =========================
// HERO FADE EFFECT
// =========================

window.addEventListener("scroll", () => {
  const hero = document.querySelector(".hero");

  if (!hero) return;

  const scroll = window.scrollY;

  hero.style.backgroundPositionY = `${scroll * 0.3}px`;
});

// =========================
// PROJECT CARD HOVER EFFECT
// =========================

document.querySelectorAll(".project-card").forEach((card) => {
  card.addEventListener("mouseenter", () => {
    card.style.transform = "translateY(-8px) scale(1.02)";
  });

  card.addEventListener("mouseleave", () => {
    card.style.transform = "translateY(0) scale(1)";
  });
});

// =========================
// CURRENT YEAR
// =========================

const footer = document.querySelector("footer p");

if (footer) {
  footer.innerHTML = `© ${new Date().getFullYear()} Nisarga MD | Python Developer | Full Stack Web Developer`;
}

console.log("Portfolio Loaded Successfully 🚀");
