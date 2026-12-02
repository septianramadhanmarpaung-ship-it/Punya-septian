/* =========================================
   CREW LP3I PEKANBARU
   Interactive Website Script
   ========================================= */

document.addEventListener("DOMContentLoaded", () => {

  // MOBILE NAVIGATION
  const menuToggle = document.getElementById("menuToggle");
  const mainNav = document.getElementById("mainNav");

  if (menuToggle && mainNav) {
    menuToggle.addEventListener("click", () => {
      const isOpen = mainNav.classList.toggle("open");

      menuToggle.setAttribute("aria-expanded", String(isOpen));
      menuToggle.setAttribute(
        "aria-label",
        isOpen ? "Tutup menu navigasi" : "Buka menu navigasi"
      );
    });

    // Close menu after selecting a navigation link
    mainNav.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => {
        mainNav.classList.remove("open");
        menuToggle.setAttribute("aria-expanded", "false");
        menuToggle.setAttribute("aria-label", "Buka menu navigasi");
      });
    });

    // Close menu when clicking outside
    document.addEventListener("click", (event) => {
      const clickedInside =
        mainNav.contains(event.target) ||
        menuToggle.contains(event.target);

      if (!clickedInside) {
        mainNav.classList.remove("open");
        menuToggle.setAttribute("aria-expanded", "false");
        menuToggle.setAttribute("aria-label", "Buka menu navigasi");
      }
    });

    // Close menu with Escape key
    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape") {
        mainNav.classList.remove("open");
        menuToggle.setAttribute("aria-expanded", "false");
        menuToggle.setAttribute("aria-label", "Buka menu navigasi");
        menuToggle.focus();
      }
    });
  }

  // SCROLL REVEAL ANIMATION
  const revealElements = document.querySelectorAll(".reveal");

  const showImmediately = () => {
    revealElements.forEach((element) => {
      element.classList.add("visible");
    });
  };

  if ("IntersectionObserver" in window) {
    const revealObserver = new IntersectionObserver(
      (entries, observer) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("visible");
            observer.unobserve(entry.target);
          }
        });
      },
      {
        threshold: 0.12,
        rootMargin: "0px 0px -35px 0px"
      }
    );

    revealElements.forEach((element) => {
      revealObserver.observe(element);
    });
  } else {
    showImmediately();
  }

  // HEADER SCROLL EFFECT
  const header = document.querySelector(".site-header");

  if (header) {
    const updateHeader = () => {
      header.classList.toggle("scrolled", window.scrollY > 20);
    };

    updateHeader();

    window.addEventListener("scroll", updateHeader, {
      passive: true
    });
  }

  // FAQ ACCESSIBILITY
  const faqItems = document.querySelectorAll(".faq-item");

  faqItems.forEach((item) => {
    const summary = item.querySelector("summary");

    if (summary) {
      summary.setAttribute("aria-label", summary.textContent.trim());
    }
  });

  // COMMENT FORM PLACEHOLDER
  // Form will be connected to a shared database later.
  // Do not store visitor comments in localStorage.
  const commentForm = document.getElementById("commentForm");

  if (commentForm) {
    commentForm.addEventListener("submit", (event) => {
      event.preventDefault();

      alert(
        "Fitur komentar sedang dipersiapkan. Silakan kembali setelah fitur ini aktif."
      );
    });
  }

});
