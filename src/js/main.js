/* Portfolio interactions: mobile navigation, active links, footer year and EmailJS form. */

document.addEventListener("DOMContentLoaded", () => {
  const navToggle = document.getElementById("nav-toggle");
  const navToggleIcon = document.getElementById("nav-toggle-icon");
  const primaryNav = document.getElementById("primary-nav");
  const navLinks = document.querySelectorAll(".nav-link");
  const currentYear = document.getElementById("current-year");

  // Keep the copyright year up to date.
  if (currentYear) {
    currentYear.textContent = new Date().getFullYear();
  }

  // Mobile navigation menu.
  const closeMenu = () => {
    if (!navToggle || !primaryNav) return;

    primaryNav.classList.remove("is-open");
    navToggle.setAttribute("aria-expanded", "false");
    navToggle.setAttribute("aria-label", "Open navigation menu");

    if (navToggleIcon) {
      navToggleIcon.classList.remove("fa-xmark");
      navToggleIcon.classList.add("fa-bars");
    }
  };

  const openMenu = () => {
    if (!navToggle || !primaryNav) return;

    primaryNav.classList.add("is-open");
    navToggle.setAttribute("aria-expanded", "true");
    navToggle.setAttribute("aria-label", "Close navigation menu");

    if (navToggleIcon) {
      navToggleIcon.classList.remove("fa-bars");
      navToggleIcon.classList.add("fa-xmark");
    }
  };

  if (navToggle && primaryNav) {
    navToggle.addEventListener("click", () => {
      const isExpanded = navToggle.getAttribute("aria-expanded") === "true";
      isExpanded ? closeMenu() : openMenu();
    });

    // Close the menu after selecting a section.
    primaryNav.querySelectorAll('a[href^="#"]').forEach((link) => link.addEventListener("click", closeMenu));

    // Close the menu when the user taps outside it.
    document.addEventListener("click", (event) => {
      const clickedInsideMenu = primaryNav.contains(event.target);
      const clickedToggle = navToggle.contains(event.target);

      if (!clickedInsideMenu && !clickedToggle) closeMenu();
    });

    // Reset mobile menu state when switching to desktop width.
    window.addEventListener("resize", () => {
      if (window.matchMedia("(min-width: 1024px)").matches) {
        primaryNav.classList.remove("is-open");
        navToggle.setAttribute("aria-expanded", "false");
        navToggle.setAttribute("aria-label", "Open navigation menu");

        if (navToggleIcon) {
          navToggleIcon.classList.remove("fa-xmark");
          navToggleIcon.classList.add("fa-bars");
        }
      } else if (navToggle.getAttribute("aria-expanded") !== "true") {
        primaryNav.classList.remove("is-open");
      }
    });
  }

  // Smooth scrolling for same-page navigation links.
  document.querySelectorAll('a[href^="#"]').forEach((link) => {
    link.addEventListener("click", (event) => {
      const targetId = link.getAttribute("href");
      if (!targetId || targetId === "#") return;

      const target = document.querySelector(targetId);
      if (!target) return;

      event.preventDefault();
      target.scrollIntoView({
        behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches
          ? "auto"
          : "smooth",
        block: "start",
      });

      // Keep the URL hash in sync without causing a second jump.
      history.replaceState(null, "", targetId);
    });
  });

  // Highlight the navigation item for the section currently in view.
  const sections = document.querySelectorAll("main section[id]");
  if ("IntersectionObserver" in window && sections.length) {
    const sectionObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;

          navLinks.forEach((link) => {
            const isCurrent = link.getAttribute("href") === `#${entry.target.id}`;
            link.classList.toggle("text-blue-400", isCurrent);
            link.setAttribute("aria-current", isCurrent ? "location" : "false");
          });
        });
      },
      { rootMargin: "-35% 0px -55% 0px" }
    );

    sections.forEach((section) => sectionObserver.observe(section));
  }

  // EmailJS contact form.
  const contactForm = document.getElementById("contact-form");
  const submitButton = document.getElementById("submit-btn");
  const formStatus = document.getElementById("form-status");

  const EMAILJS_PUBLIC_KEY = "a_4oeDH1N3FO_e4YC";
  const EMAILJS_SERVICE_ID = "service_welnjvc";
  const EMAILJS_TEMPLATE_ID = "template_yi4y9lv";

  if (contactForm && submitButton && formStatus) {
    contactForm.addEventListener("submit", async (event) => {
      event.preventDefault();

      if (!contactForm.reportValidity()) return;

      if (!window.emailjs) {
        formStatus.textContent = "The message service is unavailable. Please try again later.";
        formStatus.className = "text-center text-sm text-red-400";
        return;
      }

      if (EMAILJS_PUBLIC_KEY === "a_4oeDH1N3FO_e4YC") {
        formStatus.textContent = "Add your EmailJS public key in src/js/main.js to activate this form.";
        formStatus.className = "text-center text-sm text-amber-400";
        return;
      }

      const originalButtonContent = submitButton.innerHTML;
      submitButton.disabled = true;
      submitButton.classList.add("cursor-not-allowed", "opacity-70");
      submitButton.innerHTML = 'Sending... <i class="fa-solid fa-spinner fa-spin" aria-hidden="true"></i>';
      formStatus.textContent = "";

      try {
        window.emailjs.init({ publicKey: EMAILJS_PUBLIC_KEY });
        await window.emailjs.sendForm(
          EMAILJS_SERVICE_ID,
          EMAILJS_TEMPLATE_ID,
          contactForm
        );

        formStatus.textContent = "Your message has been sent successfully. Thank you for reaching out!";
        formStatus.className = "text-center text-sm text-green-400";
        contactForm.reset();
      } catch (error) {
        console.error("EmailJS submission failed:", error);
        formStatus.textContent = "Your message could not be sent. Please try again or email me directly.";
        formStatus.className = "text-center text-sm text-red-400";
      } finally {
        submitButton.disabled = false;
        submitButton.classList.remove("cursor-not-allowed", "opacity-70");
        submitButton.innerHTML = originalButtonContent;
      }
    });
  }
});
