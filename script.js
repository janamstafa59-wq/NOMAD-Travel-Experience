/* =========================================
   NOMAD — TRAVEL & EXPERIENCE
   Main JavaScript
========================================= */

"use strict";

document.addEventListener("DOMContentLoaded", () => {

  /* ---------------------------------------
     1. PAGE LOADER
  --------------------------------------- */

  const loader = document.getElementById("loader");

  const hideLoader = () => {
    if (loader) loader.classList.add("hidden");
  };

  window.addEventListener("load", hideLoader, { once: true });
  setTimeout(hideLoader, 2500);


  /* ---------------------------------------
     2. MOBILE NAVIGATION
  --------------------------------------- */

  const menuToggle = document.getElementById("menuToggle");
  const mainNav = document.getElementById("mainNav");
  const navLinks = document.querySelectorAll(".main-nav a");

  function closeMenu() {
    menuToggle.classList.remove("active");
    mainNav.classList.remove("open");
    menuToggle.setAttribute("aria-expanded", "false");
    document.body.classList.remove("menu-open");
  }

  menuToggle.addEventListener("click", () => {
    const isOpen = mainNav.classList.toggle("open");

    menuToggle.classList.toggle("active", isOpen);
    menuToggle.setAttribute("aria-expanded", String(isOpen));
    document.body.classList.toggle("menu-open", isOpen);
  });

  navLinks.forEach(link => {
    link.addEventListener("click", closeMenu);
  });

  window.addEventListener("resize", () => {
    if (window.innerWidth > 760) closeMenu();
  });


  /* ---------------------------------------
     3. TOAST NOTIFICATIONS
  --------------------------------------- */

  const toast = document.getElementById("toast");
  let toastTimer;

  function showToast(message) {
    if (!toast) return;

    toast.textContent = message;
    toast.classList.add("show");

    clearTimeout(toastTimer);

    toastTimer = setTimeout(() => {
      toast.classList.remove("show");
    }, 2600);
  }


  /* ---------------------------------------
     4. REVEAL ON SCROLL
  --------------------------------------- */

  const revealElements = document.querySelectorAll(".reveal");

  if ("IntersectionObserver" in window) {
    const revealObserver = new IntersectionObserver((entries, observer) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          observer.unobserve(entry.target);
        }
      });
    }, {
      threshold: 0.12,
      rootMargin: "0px 0px -35px 0px"
    });

    revealElements.forEach(element => {
      revealObserver.observe(element);
    });
  } else {
    revealElements.forEach(element => {
      element.classList.add("visible");
    });
  }


  /* ---------------------------------------
     5. DESTINATION FILTERS
  --------------------------------------- */

  const destinationFilters = document.querySelectorAll(
    "#destinationFilters .filter-btn"
  );

  const destinationCards = document.querySelectorAll(
    ".destination-card"
  );

  const emptyDestinations = document.getElementById(
    "emptyDestinations"
  );

  destinationFilters.forEach(button => {
    button.addEventListener("click", () => {

      destinationFilters.forEach(item => {
        item.classList.remove("active");
      });

      button.classList.add("active");

      const selectedCategory = button.dataset.filter;
      let visibleCount = 0;

      destinationCards.forEach(card => {
        const matches =
          selectedCategory === "all" ||
          card.dataset.category === selectedCategory;

        card.classList.toggle("hidden-card", !matches);

        if (matches) visibleCount++;
      });

      emptyDestinations.classList.toggle(
        "show",
        visibleCount === 0
      );
    });
  });


  /* ---------------------------------------
     6. HOTEL FILTERS
  --------------------------------------- */

  const hotelFilters = document.querySelectorAll(
    "#hotelFilters .filter-btn"
  );

  const hotelCards = document.querySelectorAll(".hotel-card");
  const emptyHotels = document.getElementById("emptyHotels");

  hotelFilters.forEach(button => {
    button.addEventListener("click", () => {

      hotelFilters.forEach(item => {
        item.classList.remove("active");
      });

      button.classList.add("active");

      const selectedCategory = button.dataset.filter;
      let visibleCount = 0;

      hotelCards.forEach(card => {
        const matches =
          selectedCategory === "all" ||
          card.dataset.category === selectedCategory;

        card.classList.toggle("hidden-card", !matches);

        if (matches) visibleCount++;
      });

      emptyHotels.classList.toggle(
        "show",
        visibleCount === 0
      );
    });
  });


  /* ---------------------------------------
     7. SAVE FAVORITE HOTELS
  --------------------------------------- */

  const savedCount = document.getElementById("savedCount");
  const saveButtons = document.querySelectorAll(".save-btn");

  let savedHotels = [];

  try {
    const storedHotels = localStorage.getItem("nomadSavedHotels");
    savedHotels = storedHotels ? JSON.parse(storedHotels) : [];

    if (!Array.isArray(savedHotels)) {
      savedHotels = [];
    }
  } catch (error) {
    savedHotels = [];
  }

  function updateSavedHotels() {
    saveButtons.forEach(button => {
      const hotelCard = button.closest(".hotel-card");
      const hotelName = hotelCard.dataset.hotel;
      const isSaved = savedHotels.includes(hotelName);

      button.classList.toggle("saved", isSaved);
      button.setAttribute("aria-pressed", String(isSaved));
      button.textContent = isSaved ? "♥" : "♡";
    });

    savedCount.textContent = savedHotels.length;

    try {
      localStorage.setItem(
        "nomadSavedHotels",
        JSON.stringify(savedHotels)
      );
    } catch (error) {
      showToast("Your browser could not save this preference.");
    }
  }

  saveButtons.forEach(button => {
    button.addEventListener("click", () => {

      const hotelCard = button.closest(".hotel-card");
      const hotelName = hotelCard.dataset.hotel;

      if (savedHotels.includes(hotelName)) {
        savedHotels = savedHotels.filter(
          name => name !== hotelName
        );

        showToast(`${hotelName} removed from your saved stays.`);
      } else {
        savedHotels.push(hotelName);
        showToast(`${hotelName} added to your saved stays.`);
      }

      updateSavedHotels();
    });
  });

  updateSavedHotels();


  /* ---------------------------------------
     8. DESTINATION QUICK SELECT
  --------------------------------------- */

  const destinationLinks = document.querySelectorAll(
    ".card-arrow[data-place]"
  );

  const tripDestination = document.getElementById(
    "tripDestination"
  );

  destinationLinks.forEach(link => {
    link.addEventListener("click", () => {
      tripDestination.value = link.dataset.place;
    });
  });


  /* ---------------------------------------
     9. EXPERIENCE SELECTOR
  --------------------------------------- */

  const experienceItems = document.querySelectorAll(
    ".experience-item"
  );

  const tripStyle = document.getElementById("tripStyle");

  experienceItems.forEach(item => {
    item.addEventListener("click", () => {

      experienceItems.forEach(other => {
        other.classList.remove("selected");
      });

      item.classList.add("selected");

      const experienceName = item.dataset.experience;
      tripStyle.value = experienceName;

      showToast(`${experienceName} selected for your journey.`);

      document.getElementById("planner").scrollIntoView({
        behavior: "smooth",
        block: "center"
      });
    });
  });


  /* ---------------------------------------
     10. TRIP PLANNER
  --------------------------------------- */

  const tripForm = document.getElementById("tripForm");
  const tripDate = document.getElementById("tripDate");
  const formFeedback = document.getElementById("formFeedback");

  const now = new Date();

  const currentMonth =
    `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, "0")}`;

  tripDate.min = currentMonth;

  tripForm.addEventListener("submit", event => {
    event.preventDefault();

    const destination = tripDestination.value.trim();
    const style = tripStyle.value;
    const travelers = document.getElementById("tripTravelers").value;
    const date = tripDate.value;

    if (!destination || !style) {
      formFeedback.textContent =
        "Please choose a destination and travel style.";

      return;
    }

    if (date && date < currentMonth) {
      formFeedback.textContent =
        "Please select a future travel month.";

      return;
    }

    const journey = {
      destination,
      style,
      travelers,
      date: date || "Not decided yet",
      createdAt: new Date().toISOString()
    };

    try {
      const existingTrips = JSON.parse(
        localStorage.getItem("nomadTrips") || "[]"
      );

      const trips = Array.isArray(existingTrips)
        ? existingTrips
        : [];

      trips.push(journey);

      localStorage.setItem(
        "nomadTrips",
        JSON.stringify(trips)
      );

      formFeedback.textContent =
        `Your ${destination} journey has been saved on this device.`;

      showToast("Your journey idea has been saved.");

      tripForm.reset();

    } catch (error) {
      formFeedback.textContent =
        "Your browser could not save the journey. Please check storage settings.";
    }
  });


  /* ---------------------------------------
     11. PARALLAX IMAGE MOVEMENT
  --------------------------------------- */

  const parallaxElements = [
    {
      element: document.querySelector(".hero-image"),
      speed: 0.12,
      scale: 1.05
    },
    {
      element: document.querySelector(".feature-bg"),
      speed: 0.08,
      scale: 1.06
    }
  ].filter(item => item.element);

  let parallaxTicking = false;

  function updateParallax() {
    const viewportHeight = window.innerHeight;

    parallaxElements.forEach(item => {
      const rect = item.element.parentElement.getBoundingClientRect();

      if (rect.bottom < 0 || rect.top > viewportHeight) return;

      const distanceFromCenter =
        (rect.top + rect.height / 2 - viewportHeight / 2);

      const movement = distanceFromCenter * item.speed;

      item.element.style.transform =
        `translate3d(0, ${movement}px, 0) scale(${item.scale})`;
    });

    parallaxTicking = false;
  }

  window.addEventListener("scroll", () => {
    if (!parallaxTicking) {
      window.requestAnimationFrame(updateParallax);
      parallaxTicking = true;
    }
  }, { passive: true });

  updateParallax();


  /* ---------------------------------------
     12. SOFT CLOUD / MIST CURSOR EFFECT
  --------------------------------------- */

  const canvas = document.getElementById("wind-canvas");
  const context = canvas.getContext("2d");

  const cursorGlow = document.getElementById("cursorGlow");

  const reducedMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
  ).matches;

  let canvasWidth = 0;
  let canvasHeight = 0;
  let pixelRatio = 1;

  const mistParticles = [];
  const maxMistParticles = 100;

  let previousMouse = {
    x: -1000,
    y: -1000
  };

  function resizeCanvas() {
    pixelRatio = Math.min(window.devicePixelRatio || 1, 2);

    canvasWidth = window.innerWidth;
    canvasHeight = window.innerHeight;

    canvas.width = canvasWidth * pixelRatio;
    canvas.height = canvasHeight * pixelRatio;

    canvas.style.width = `${canvasWidth}px`;
    canvas.style.height = `${canvasHeight}px`;

    context.setTransform(
      pixelRatio,
      0,
      0,
      pixelRatio,
      0,
      0
    );
  }

  resizeCanvas();

  window.addEventListener("resize", resizeCanvas);


  /* Create one soft cloud puff */

  function createMist(x, y, velocityX, velocityY) {
    const direction = Math.atan2(velocityY, velocityX);

    const spread = 24 + Math.random() * 42;
    const radius = 35 + Math.random() * 55;

    mistParticles.push({
      x: x + (Math.random() - 0.5) * spread,
      y: y + (Math.random() - 0.5) * spread,

      radius,

      scaleX: 1.1 + Math.random() * 1.2,
      scaleY: 0.65 + Math.random() * 0.55,

      velocityX:
        Math.cos(direction) * (0.25 + Math.random() * 0.65) +
        (Math.random() - 0.5) * 0.7,

      velocityY:
        Math.sin(direction) * (0.25 + Math.random() * 0.65) +
        (Math.random() - 0.5) * 0.7,

      life: 1,
      fadeSpeed: 0.009 + Math.random() * 0.009,

      rotation: Math.random() * Math.PI,

      opacity: 0.09 + Math.random() * 0.07
    });

    if (mistParticles.length > maxMistParticles) {
      mistParticles.splice(
        0,
        mistParticles.length - maxMistParticles
      );
    }
  }


  /* Draw a soft, translucent cloud */

  function drawMistParticle(particle) {
    const fade = particle.life * particle.life;

    context.save();

    context.translate(particle.x, particle.y);
    context.rotate(particle.rotation);
    context.scale(particle.scaleX, particle.scaleY);

    const gradient = context.createRadialGradient(
      0, 0, 0,
      0, 0, particle.radius
    );

    gradient.addColorStop(
      0,
      `rgba(225, 210, 190, ${particle.opacity * fade})`
    );

    gradient.addColorStop(
      0.35,
      `rgba(218, 199, 174, ${particle.opacity * 0.65 * fade})`
    );

    gradient.addColorStop(
      0.7,
      `rgba(210, 192, 170, ${particle.opacity * 0.25 * fade})`
    );

    gradient.addColorStop(
      1,
      "rgba(210, 192, 170, 0)"
    );

    context.fillStyle = gradient;

    context.beginPath();
    context.arc(
      0,
      0,
      particle.radius,
      0,
      Math.PI * 2
    );
    context.fill();

    context.restore();
  }


  /* Animate and fade all mist particles */

  function drawMist() {
    context.clearRect(0, 0, canvasWidth, canvasHeight);

    for (let i = mistParticles.length - 1; i >= 0; i--) {
      const particle = mistParticles[i];

      particle.x += particle.velocityX;
      particle.y += particle.velocityY;

      particle.velocityX *= 0.985;
      particle.velocityY *= 0.985;

      particle.rotation += 0.0015;

      particle.life -= particle.fadeSpeed;

      drawMistParticle(particle);

      if (particle.life <= 0) {
        mistParticles.splice(i, 1);
      }
    }

    if (!reducedMotion) {
      window.requestAnimationFrame(drawMist);
    }
  }


  if (!reducedMotion) {

    drawMist();

    window.addEventListener("pointermove", event => {
      const x = event.clientX;
      const y = event.clientY;

      const velocityX = x - previousMouse.x;
      const velocityY = y - previousMouse.y;

      const speed = Math.hypot(velocityX, velocityY);

      if (speed > 1.5) {

        const particleCount = Math.min(
          5,
          Math.ceil(speed / 9)
        );

        for (let i = 0; i < particleCount; i++) {
          createMist(
            x + (Math.random() - 0.5) * 18,
            y + (Math.random() - 0.5) * 18,
            velocityX,
            velocityY
          );
        }
      }

      previousMouse.x = x;
      previousMouse.y = y;

      cursorGlow.style.left = `${x}px`;
      cursorGlow.style.top = `${y}px`;

      document.body.classList.add("has-pointer");

    }, { passive: true });


    window.addEventListener("pointerleave", () => {
      document.body.classList.remove("has-pointer");
    });

  }


  /* ---------------------------------------
     13. FOOTER YEAR
  --------------------------------------- */

  const footerCopyright = document.querySelector(".footer-bottom span");

  if (footerCopyright) {
    footerCopyright.textContent =
      `© ${new Date().getFullYear()} NOMAD TRAVEL. ALL RIGHTS RESERVED.`;
  }

});