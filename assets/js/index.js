document.addEventListener("DOMContentLoaded", () => {
  /* =========================================================
     0️⃣ Mobile Menu Toggle
     ========================================================= */
  const mobileMenuBtn = document.getElementById("mobile-menu-btn");
  const navMenu = document.querySelector(".nav-links");

  function setMobileMenuState(isOpen) {
    if (!mobileMenuBtn || !navMenu) return;
    navMenu.classList.toggle("active", isOpen);
    mobileMenuBtn.setAttribute("aria-expanded", String(isOpen));
    const icon = mobileMenuBtn.querySelector("i");
    if (icon) {
      icon.classList.toggle("fa-bars", !isOpen);
      icon.classList.toggle("fa-xmark", isOpen);
    }
  }

  mobileMenuBtn?.addEventListener("click", (e) => {
    e.stopPropagation();
    const isOpen = !navMenu?.classList.contains("active");
    setMobileMenuState(isOpen);
  });

  /* =========================================================
     1️⃣ Active Link in Navbar on Scroll (Scroll Spy)
     ========================================================= */
  const sections = document.querySelectorAll("main section[id]");
  const navLinks = document.querySelectorAll(".nav-links a[href^='#']");

  navLinks.forEach((link) => {
    link.addEventListener("click", () => {
      setMobileMenuState(false);
    });
  });

  function updateActiveNavLink() {
    const scrollPosition = window.scrollY + 150;

    sections.forEach((section) => {
      const sectionTop = section.offsetTop;
      const sectionHeight = section.offsetHeight;
      const sectionId = section.getAttribute("id");

      if (
        scrollPosition >= sectionTop &&
        scrollPosition < sectionTop + sectionHeight
      ) {
        navLinks.forEach((link) => {
          link.classList.remove("active");
          if (link.getAttribute("href") === `#${sectionId}`) {
            link.classList.add("active");
          }
        });
      }
    });
  }

  window.addEventListener("scroll", updateActiveNavLink);
  updateActiveNavLink();

  /* =========================================================
     2️⃣ Dark & Light Theme Switch
     ========================================================= */
  const htmlElement = document.documentElement;
  const themeToggleBtn = document.getElementById("theme-toggle-button");

  const savedTheme = localStorage.getItem("theme");
  if (savedTheme === "light") {
    htmlElement.classList.remove("dark");
    themeToggleBtn?.setAttribute("aria-pressed", "true");
  } else {
    htmlElement.classList.add("dark");
    themeToggleBtn?.setAttribute("aria-pressed", "false");
  }

  themeToggleBtn?.addEventListener("click", () => {
    const isDark = htmlElement.classList.toggle("dark");
    localStorage.setItem("theme", isDark ? "dark" : "light");
    themeToggleBtn.setAttribute("aria-pressed", String(!isDark));
  });

  /* =========================================================
     3️⃣ Portfolio Navs & Tabs Filtering
     ========================================================= */
  const filterButtons = document.querySelectorAll(".portfolio-filter");
  const portfolioItems = document.querySelectorAll(".portfolio-item");

  const activeFilterClasses = [
    "active",
    "bg-linear-to-r",
    "from-primary",
    "to-secondary",
    "text-white",
    "hover:shadow-lg",
    "hover:shadow-primary/50",
  ];
  const inactiveFilterClasses = [
    "bg-white",
    "dark:bg-slate-800",
    "text-slate-600",
    "dark:text-slate-300",
    "hover:bg-slate-100",
    "dark:hover:bg-slate-700",
    "border",
    "border-slate-300",
    "dark:border-slate-700",
  ];

  filterButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      const filterValue = btn.getAttribute("data-filter");

      filterButtons.forEach((b) => {
        b.classList.remove(...activeFilterClasses);
        b.classList.add(...inactiveFilterClasses);
        b.setAttribute("aria-pressed", "false");
      });

      btn.classList.remove(...inactiveFilterClasses);
      btn.classList.add(...activeFilterClasses);
      btn.setAttribute("aria-pressed", "true");

      portfolioItems.forEach((item) => {
        const category = item.getAttribute("data-category");
        if (filterValue === "all" || category === filterValue) {
          item.classList.remove("hidden");
        } else {
          item.classList.add("hidden");
        }
      });
    });
  });

  /* =========================================================
     4️⃣ Testimonials Carousel (RTL Support)
     ========================================================= */
  const carousel = document.getElementById("testimonials-carousel");
  const cards = document.querySelectorAll(".testimonial-card");
  const nextBtn = document.getElementById("next-testimonial");
  const prevBtn = document.getElementById("prev-testimonial");
  const indicators = document.querySelectorAll(".carousel-indicator");

  let currentIndex = 0;

  function getVisibleCardsCount() {
    if (window.innerWidth >= 1024) return 3;
    if (window.innerWidth >= 640) return 2;
    return 1;
  }

  function updateCarousel() {
    if (!carousel || cards.length === 0) return;

    const visibleCards = getVisibleCardsCount();
    const maxIndex = Math.max(0, cards.length - visibleCards);

    if (currentIndex > maxIndex) currentIndex = maxIndex;
    if (currentIndex < 0) currentIndex = 0;

    const stepPercentage = 100 / visibleCards;
    carousel.style.transform = `translateX(${currentIndex * stepPercentage}%)`;

    if (indicators.length > 0) {
      const activeIndicatorIdx = Math.min(currentIndex, indicators.length - 1);
      indicators.forEach((indicator, idx) => {
        const isSelected = idx === activeIndicatorIdx;
        indicator.classList.toggle("bg-accent", isSelected);
        indicator.classList.toggle("scale-125", isSelected);
        indicator.classList.toggle("dark:bg-slate-600", !isSelected);
        indicator.setAttribute("aria-selected", String(isSelected));
      });
    }
  }

  nextBtn?.addEventListener("click", () => {
    const maxIndex = Math.max(0, cards.length - getVisibleCardsCount());
    currentIndex = currentIndex >= maxIndex ? 0 : currentIndex + 1;
    updateCarousel();
  });

  prevBtn?.addEventListener("click", () => {
    const maxIndex = Math.max(0, cards.length - getVisibleCardsCount());
    currentIndex = currentIndex <= 0 ? maxIndex : currentIndex - 1;
    updateCarousel();
  });

  indicators.forEach((indicator) => {
    indicator.addEventListener("click", () => {
      const idx = parseInt(indicator.getAttribute("data-index"), 10);
      if (!isNaN(idx)) {
        const maxIndex = Math.max(0, cards.length - getVisibleCardsCount());
        currentIndex = Math.min(idx, maxIndex);
        updateCarousel();
      }
    });
  });

  window.addEventListener("resize", updateCarousel);
  updateCarousel();

  /* =========================================================
     5️⃣ Customization Sidebar (Gear Icon, Colors & Fonts)
     ========================================================= */
  const settingsToggle = document.getElementById("settings-toggle");
  const settingsSidebar = document.getElementById("settings-sidebar");
  const closeSettingsBtn = document.getElementById("close-settings");
  const fontOptions = document.querySelectorAll(".font-option");
  const colorsGrid = document.getElementById("theme-colors-grid");
  const resetSettingsBtn = document.getElementById("reset-settings");

  const themeColors = [
    { name: "Indigo", primary: "#6366f1", secondary: "#8b5cf6", accent: "#a855f7" },
    { name: "Emerald", primary: "#10b981", secondary: "#059669", accent: "#34d399" },
    { name: "Rose", primary: "#f43f5e", secondary: "#e11d48", accent: "#fb7185" },
    { name: "Amber", primary: "#f59e0b", secondary: "#d97706", accent: "#fbbf24" },
    { name: "Sky", primary: "#0ea5e9", secondary: "#0284c7", accent: "#38bdf8" },
    { name: "Violet", primary: "#8b5cf6", secondary: "#7c3aed", accent: "#c084fc" },
    { name: "Teal", primary: "#14b8a6", secondary: "#0d9488", accent: "#2dd4bf" },
    { name: "Orange", primary: "#f97316", secondary: "#ea580c", accent: "#fb923c" },
  ];

  function openSidebar() {
    settingsSidebar?.classList.remove("translate-x-full");
    settingsSidebar?.setAttribute("aria-hidden", "false");
    settingsToggle?.setAttribute("aria-expanded", "true");
  }

  function closeSidebar() {
    settingsSidebar?.classList.add("translate-x-full");
    settingsSidebar?.setAttribute("aria-hidden", "true");
    settingsToggle?.setAttribute("aria-expanded", "false");
  }

  settingsToggle?.addEventListener("click", (e) => {
    e.stopPropagation();
    const isClosed = settingsSidebar?.classList.contains("translate-x-full");
    isClosed ? openSidebar() : closeSidebar();
  });

  closeSettingsBtn?.addEventListener("click", closeSidebar);

  document.addEventListener("click", (e) => {
    if (
      settingsSidebar &&
      !settingsSidebar.classList.contains("translate-x-full") &&
      !settingsSidebar.contains(e.target) &&
      !settingsToggle?.contains(e.target)
    ) {
      closeSidebar();
    }
    if (
      navMenu?.classList.contains("active") &&
      !navMenu.contains(e.target) &&
      !mobileMenuBtn?.contains(e.target)
    ) {
      setMobileMenuState(false);
    }
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      closeSidebar();
      setMobileMenuState(false);
    }
  });

  function applyFont(fontName) {
    document.body.classList.remove("font-alexandria", "font-tajawal", "font-cairo");
    document.body.classList.add(`font-${fontName}`);

    fontOptions.forEach((btn) => {
      const isMatch = btn.getAttribute("data-font") === fontName;
      btn.classList.toggle("active", isMatch);
      btn.classList.toggle("border-primary", isMatch);
      btn.setAttribute("aria-checked", String(isMatch));
    });

    localStorage.setItem("customFont", fontName);
  }

  fontOptions.forEach((btn) => {
    btn.addEventListener("click", () => {
      const selectedFont = btn.getAttribute("data-font");
      if (selectedFont) applyFont(selectedFont);
    });
  });

  function applyColors(colorObj) {
    htmlElement.style.setProperty("--color-primary", colorObj.primary);
    htmlElement.style.setProperty("--color-secondary", colorObj.secondary);
    htmlElement.style.setProperty("--color-accent", colorObj.accent);

    document.querySelectorAll(".theme-color-btn").forEach((btn) => {
      const isSelected = btn.getAttribute("data-color-name") === colorObj.name;
      btn.classList.toggle("ring-2", isSelected);
      btn.classList.toggle("ring-offset-2", isSelected);
      btn.classList.toggle("ring-primary", isSelected);
      btn.classList.toggle("dark:ring-offset-slate-900", isSelected);
    });

    localStorage.setItem("customColors", JSON.stringify(colorObj));
  }

  if (colorsGrid) {
    colorsGrid.innerHTML = "";
    themeColors.forEach((color) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className =
        "theme-color-btn w-10 h-10 rounded-full mx-auto transition-transform hover:scale-110 focus:outline-none";
      btn.style.background = `linear-gradient(135deg, ${color.primary}, ${color.secondary})`;
      btn.setAttribute("aria-label", `تفعيل لون ${color.name}`);
      btn.setAttribute("data-color-name", color.name);

      btn.addEventListener("click", () => applyColors(color));
      colorsGrid.appendChild(btn);
    });
  }

  const savedFont = localStorage.getItem("customFont") || "tajawal";
  applyFont(savedFont);

  const savedColors = localStorage.getItem("customColors");
  if (savedColors) {
    try {
      applyColors(JSON.parse(savedColors));
    } catch {
      applyColors(themeColors[0]);
    }
  } else {
    applyColors(themeColors[0]);
  }

  resetSettingsBtn?.addEventListener("click", () => {
    localStorage.removeItem("customFont");
    localStorage.removeItem("customColors");
    applyFont("tajawal");
    applyColors(themeColors[0]);
  });

  /* =========================================================
     6️⃣ Scroll to Top Button
     ========================================================= */
  const scrollToTopBtn = document.getElementById("scroll-to-top");

  window.addEventListener("scroll", () => {
    if (!scrollToTopBtn) return;
    if (window.scrollY > 400) {
      scrollToTopBtn.classList.remove("opacity-0", "invisible");
      scrollToTopBtn.classList.add("opacity-100", "visible");
    } else {
      scrollToTopBtn.classList.add("opacity-0", "invisible");
      scrollToTopBtn.classList.remove("opacity-100", "visible");
    }
  });

  scrollToTopBtn?.addEventListener("click", () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  });

  /* =========================================================
     7️⃣ Custom Select + Contact Form Submission + CV Action
     ========================================================= */
  document.querySelectorAll(".custom-select-wrapper").forEach((wrapper) => {
    const selectTrigger = wrapper.querySelector(".custom-select");
    const optionsList = wrapper.querySelector(".custom-options");
    const selectedText = wrapper.querySelector(".selected-text");
    const arrowIcon = wrapper.querySelector("i");
    const options = wrapper.querySelectorAll(".custom-option");
    const hiddenInput = wrapper.querySelector('input[type="hidden"]');

    selectTrigger?.addEventListener("click", (e) => {
      e.stopPropagation();
      const isHidden = optionsList?.classList.contains("hidden");
      document.querySelectorAll(".custom-options").forEach((el) => el.classList.add("hidden"));
      document.querySelectorAll(".custom-select").forEach((el) => el.setAttribute("aria-expanded", "false"));
      document.querySelectorAll(".custom-select i").forEach((icon) => icon.classList.remove("rotate-180"));

      if (isHidden && optionsList) {
        optionsList.classList.remove("hidden");
        arrowIcon?.classList.add("rotate-180");
        selectTrigger.setAttribute("aria-expanded", "true");
      }
    });

    options.forEach((option) => {
      option.addEventListener("click", () => {
        const value = option.getAttribute("data-value") || "";
        if (selectedText) {
          selectedText.textContent = value;
          selectedText.classList.remove("text-slate-500", "dark:text-slate-400");
        }
        if (hiddenInput) {
          hiddenInput.value = value;
        }
        optionsList?.classList.add("hidden");
        arrowIcon?.classList.remove("rotate-180");
        selectTrigger?.setAttribute("aria-expanded", "false");
      });
    });
  });

  document.addEventListener("click", () => {
    document.querySelectorAll(".custom-options").forEach((el) => el.classList.add("hidden"));
    document.querySelectorAll(".custom-select").forEach((el) => el.setAttribute("aria-expanded", "false"));
    document.querySelectorAll(".custom-select i").forEach((icon) => icon.classList.remove("rotate-180"));
  });

  const contactForm = document.getElementById("contact-form");
  const formStatus = document.getElementById("form-status");

  contactForm?.addEventListener("submit", (e) => {
    e.preventDefault();
    const formData = new FormData(contactForm);
    const payload = Object.fromEntries(formData.entries());

    if (formStatus) {
      formStatus.classList.remove("hidden", "text-red-500");
      formStatus.classList.add("text-emerald-500");
      formStatus.textContent = `تم إرسال رسالتك بنجاح يا ${payload["full-name"] || "صديقي"}!`;
    }
    contactForm.reset();
    document.querySelectorAll(".custom-select-wrapper").forEach((wrapper) => {
      const selectedText = wrapper.querySelector(".selected-text");
      const hiddenInput = wrapper.querySelector('input[type="hidden"]');
      if (hiddenInput) hiddenInput.value = "";
      if (selectedText) {
        selectedText.classList.add("text-slate-500", "dark:text-slate-400");
        if (hiddenInput?.name === "project-type") selectedText.textContent = "اختر نوع المشروع";
        if (hiddenInput?.name === "budget") selectedText.textContent = "اختر الميزانية";
      }
    });
  });

  const downloadCvBtn = document.getElementById("download-cv-btn");
  downloadCvBtn?.addEventListener("click", (e) => {
    if (downloadCvBtn.getAttribute("href") === "#") {
      e.preventDefault();
      window.scrollTo({
        top: document.getElementById("experience")?.offsetTop || 0,
        behavior: "smooth",
      });
    }
  });
});