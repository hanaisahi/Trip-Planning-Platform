document.addEventListener("DOMContentLoaded", () => {
  
  const menuToggle = document.getElementById("menuToggle");
  const mainNav = document.getElementById("mainNav");

  if (menuToggle && mainNav) {
    menuToggle.addEventListener("click", () => {
      const isOpen = mainNav.classList.toggle("open");
      menuToggle.setAttribute("aria-expanded", String(isOpen));
    });
  }

  const currentPage = window.location.pathname.split("/").pop() || "home.html";
  document.querySelectorAll(".nav-links a[href], .header-actions a[href]").forEach((link) => {
    if (link.getAttribute("href") === currentPage) {
      link.classList.add("active");
    }
  });

 
  const slides = [
    {
      location: "Scottish Highlands",
      display: "DISCOVER",
      subtitle: "Explore the beauty of nature like never before",
      image: "images/hero-highlands.jpg",
      nextPreview: "images/dest-whitehaven.jpg",
      nextLabel: "Next: Whitehaven Cove"
    },
    {
      location: "Whitehaven, Australia",
      display: "SERENITY",
      subtitle: "Sunset cruises with crystal waters, private coves and curated dining",
      image: "images/dest-whitehaven.jpg",
      nextPreview: "images/dest-lucerne.jpg",
      nextLabel: "Next: Lake Lucerne"
    },
    {
      location: "Lake Lucerne, Switzerland",
      display: "ALPINE",
      subtitle: "Panoramic rail routes paired with lakeside boutique stays",
      image: "images/dest-lucerne.jpg",
      nextPreview: "images/dest-positano.jpg",
      nextLabel: "Next: Positano Coast"
    },
    {
      location: "Positano, Italy",
      display: "RIVIERA",
      subtitle: "Timeless Mediterranean terraces and private boat transfers",
      image: "images/dest-positano.jpg",
      nextPreview: "images/dest-zermatt.jpg",
      nextLabel: "Next: Zermatt Alps"
    },
    {
      location: "Zermatt, Swiss Alps",
      display: "SANCTUARY",
      subtitle: "High-altitude timber lodges beneath dramatic alpine peaks",
      image: "images/dest-zermatt.jpg",
      nextPreview: "images/hero-highlands.jpg",
      nextLabel: "Next: Scottish Highlands"
    }
  ];

  let currentSlide = 0;
  const heroSection = document.getElementById("heroSection") || document.querySelector(".hero-card");
  const heroLocation = document.getElementById("heroLocation") || document.querySelector(".hero-location-pill");
  const heroDisplayTitle = document.getElementById("heroDisplayTitle") || document.querySelector(".hero-display-title");
  const heroSubtitle = document.getElementById("heroSubtitle") || document.querySelector(".hero-subtitle");
  const heroPreviewImg = document.getElementById("heroPreviewImg") || document.querySelector(".hero-preview-card img");
  const heroPreviewTitle = document.getElementById("heroPreviewTitle") || document.querySelector(".preview-caption");
  const heroBars = document.querySelectorAll(".slider-bars .bar");

  function renderSlide(index) {
    if (!heroSection) return;
    currentSlide = (index + slides.length) % slides.length;
    const item = slides[currentSlide];

    heroSection.style.backgroundImage = `url('${item.image}')`;
    if (heroLocation) heroLocation.textContent = item.location;
    if (heroDisplayTitle) heroDisplayTitle.textContent = item.display;
    if (heroSubtitle) heroSubtitle.textContent = item.subtitle;
    if (heroPreviewImg) heroPreviewImg.src = item.nextPreview;
    if (heroPreviewTitle) heroPreviewTitle.textContent = item.nextLabel;

    heroBars.forEach((bar, i) => {
      bar.classList.toggle("active", i === currentSlide);
    });
  }

  const heroArrows = document.querySelectorAll(".slider-controls .slider-arrow");
  const heroPrev = document.getElementById("heroPrev") || heroArrows[0];
  const heroNext = document.getElementById("heroNext") || heroArrows[1];
  const heroPreviewTrigger = document.getElementById("heroPreviewTrigger") || document.querySelector(".hero-preview-card");

  if (heroPrev) {
    heroPrev.addEventListener("click", () => renderSlide(currentSlide - 1));
  }
  if (heroNext) {
    heroNext.addEventListener("click", () => renderSlide(currentSlide + 1));
  }
  if (heroPreviewTrigger) {
    heroPreviewTrigger.addEventListener("click", () => renderSlide(currentSlide + 1));
  }

  heroBars.forEach((bar, i) => {
    bar.addEventListener("click", () => {
      const idx = bar.dataset.index !== undefined ? Number(bar.dataset.index) : i;
      renderSlide(idx);
    });
  });

  
  const recTrack = document.getElementById("recTrack");
  const recBtns = document.querySelectorAll(".carousel-nav .circle-nav-btn");
  const recPrev = document.getElementById("recPrev") || recBtns[0];
  const recNext = document.getElementById("recNext") || recBtns[1];

  if (recTrack && recPrev) {
    recPrev.addEventListener("click", () => {
      recTrack.scrollBy({ left: -320, behavior: "smooth" });
    });
  }
  if (recTrack && recNext) {
    recNext.addEventListener("click", () => {
      recTrack.scrollBy({ left: 320, behavior: "smooth" });
    });
  }

 
  const homeSearchForm = document.getElementById("homeSearchForm");
  if (homeSearchForm) {
    homeSearchForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const q = document.getElementById("homeLocationInput")?.value.trim() || "";
      const landscape = document.getElementById("homeLandscapeSelect")?.value || "all";
      const params = new URLSearchParams();
      if (q) params.set("q", q);
      if (landscape && landscape !== "all") params.set("landscape", landscape);
      const queryString = params.toString();
      window.location.href = queryString ? `destinations.html?${queryString}` : "destinations.html";
    });
  }

  const destCards = document.querySelectorAll(".catalog-grid .dest-card");
  const filterPills = document.querySelectorAll(".filter-pill");
  const destSearchInput = document.getElementById("destSearchInput");
  const filterStatus = document.getElementById("filterStatus");

  if (destCards.length > 0) {
    let activeCategory = "all";

    function applyDestinationFilters() {
      const term = (destSearchInput?.value || "").toLowerCase().trim();
      let visibleCount = 0;

      destCards.forEach((card) => {
        const category = (card.dataset.category || "").toLowerCase();
        const text = card.textContent.toLowerCase();
        const matchesCat = activeCategory === "all" || category === activeCategory;
        const matchesText = !term || text.includes(term);

        if (matchesCat && matchesText) {
          card.style.display = "flex";
          visibleCount++;
        } else {
          card.style.display = "none";
        }
      });

      if (filterStatus) {
        filterStatus.textContent = `Showing ${visibleCount} of ${destCards.length} destinations`;
      }
    }

    filterPills.forEach((pill) => {
      pill.addEventListener("click", () => {
        filterPills.forEach((p) => p.classList.remove("active"));
        pill.classList.add("active");
        activeCategory = pill.dataset.filter || "all";
        applyDestinationFilters();
      });
    });

    if (destSearchInput) {
      destSearchInput.addEventListener("input", applyDestinationFilters);
    }

    const urlParams = new URLSearchParams(window.location.search);
    const paramLandscape = urlParams.get("landscape");
    const paramQuery = urlParams.get("q");

    if (paramLandscape) {
      activeCategory = paramLandscape.toLowerCase();
      filterPills.forEach((p) => {
        p.classList.toggle("active", (p.dataset.filter || "").toLowerCase() === activeCategory);
      });
    }
    if (paramQuery && destSearchInput) {
      destSearchInput.value = paramQuery;
    }
    applyDestinationFilters();
  }

 
  document.querySelectorAll(".toggle-password").forEach((btn) => {
    btn.addEventListener("click", () => {
      const targetId = btn.dataset.target;
      const input = targetId
        ? document.getElementById(targetId)
        : btn.parentElement?.querySelector("input");
      if (!input) return;

      const isPassword = input.type === "password";
      input.type = isPassword ? "text" : "password";
      btn.textContent = isPassword ? "Hide" : "Show";
    });
  });

  const loginForm = document.getElementById("loginForm");
  if (loginForm) {
    loginForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const feedback = document.getElementById("loginFeedback") || loginForm.querySelector(".form-feedback");
      if (feedback) {
        feedback.className = "form-feedback success";
        feedback.textContent = "Welcome back! Redirecting to your Aurelia member dashboard...";
      }
    });
  }

  const registerForm = document.getElementById("registerForm");
  if (registerForm) {
    registerForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const pass = document.getElementById("regPassword")?.value || "";
      const confirmPass = document.getElementById("regConfirmPassword")?.value || "";
      const feedback = document.getElementById("registerFeedback") || registerForm.querySelector(".form-feedback");

      if (pass && confirmPass && pass !== confirmPass) {
        if (feedback) {
          feedback.className = "form-feedback error";
          feedback.textContent = "Passwords do not match. Please check and try again.";
        }
        return;
      }

      if (feedback) {
        feedback.className = "form-feedback success";
        feedback.textContent = "Account created successfully! Welcome to Aurelia Travels.";
      }
    });
  }

  const contactForm = document.getElementById("contactForm");
  if (contactForm) {
    contactForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const name = document.getElementById("contactName")?.value.trim() || "Traveler";
      const feedback = document.getElementById("contactFeedback") || contactForm.querySelector(".form-feedback");
      if (feedback) {
        feedback.className = "form-feedback success";
        feedback.textContent = `Thank you, ${name}. Our travel curator will contact you within 24 hours.`;
      }
      contactForm.reset();
    });
  }
});