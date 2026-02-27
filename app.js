document.addEventListener("DOMContentLoaded", () => {
  // Set current year in footer
  const yearSpan = document.getElementById("year");
  if (yearSpan) {
    yearSpan.textContent = new Date().getFullYear();
  }

  // Mobile navigation
  const mobileToggle = document.getElementById("mobileToggle");
  const mobileMenu = document.getElementById("mobileMenu");
  const navLinks = document.querySelectorAll(".nav-link");

  if (mobileToggle && mobileMenu) {
    mobileToggle.addEventListener("click", () => {
      const isHidden = mobileMenu.classList.toggle("hidden");
      mobileToggle.setAttribute("aria-expanded", String(!isHidden));
      mobileToggle.innerHTML = isHidden
        ? '<i class="fas fa-bars text-lg"></i>'
        : '<i class="fas fa-times text-lg"></i>';
    });
  }

  navLinks.forEach((link) => {
    link.addEventListener("click", () => {
      if (mobileMenu && mobileToggle && !mobileMenu.classList.contains("hidden")) {
        mobileMenu.classList.add("hidden");
        mobileToggle.setAttribute("aria-expanded", "false");
        mobileToggle.innerHTML = '<i class="fas fa-bars text-lg"></i>';
      }
    });
  });

  // Reveal on scroll
  const animatedSections = document.querySelectorAll("[data-animate]");
  if ("IntersectionObserver" in window) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("opacity-100", "translate-y-0");
            entry.target.classList.remove("opacity-0", "translate-y-6");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.2 }
    );

    animatedSections.forEach((section) => {
      section.classList.add("transition-all", "duration-700", "opacity-0", "translate-y-6");
      observer.observe(section);
    });
  }

  // Handle contact form submission
  const contactForm = document.getElementById("contactForm");
  const formStatus = document.getElementById("formStatus");

  if (contactForm && formStatus) {
    contactForm.addEventListener("submit", (e) => {
      e.preventDefault();

      // Simple front-end "success" message
      formStatus.textContent = "Thank you for reaching out. We'll get back to you soon.";
      formStatus.style.color = "#059669"; // green
      contactForm.reset();
    });
  }

  // Language selector functionality
  const languageSelector = document.getElementById("languageSelector");
  const languageSelectorMobile = document.getElementById("languageSelectorMobile");
  
  // Translations object
  const translations = {
    en: {
      home: "Home",
      about: "About",
      visionMission: "Vision & Mission",
      programmes: "Programmes",
      impact: "Impact",
      support: "Support",
      contact: "Contact",
      give: "Give",
      language: "Language",
      heroTitle: "Empowering Refugee Girls Through Education",
      heroDesc: "Supporting African refugee girls with education, scholarships, and safe spaces across East Africa.",
      donateNow: "Donate Now"
    },
    ar: {
      home: "الرئيسية",
      about: "من نحن",
      visionMission: "الرؤية والرسالة",
      programmes: "البرامج",
      impact: "التأثير",
      support: "الدعم",
      contact: "اتصل بنا",
      give: "تبرع",
      language: "اللغة",
      heroTitle: "تمكين الفتيات اللاجئات من خلال التعليم",
      heroDesc: "دعم الفتيات اللاجئات الأفريقيات بالتعليم والمنح الدراسية والمساحات الآمنة في شرق أفريقيا.",
      donateNow: "تبرع الآن"
    },
    fr: {
      home: "Accueil",
      about: "À propos",
      visionMission: "Vision et Mission",
      programmes: "Programmes",
      impact: "Impact",
      support: "Soutien",
      contact: "Contact",
      give: "Donner",
      language: "Langue",
      heroTitle: "Autonomiser les Filles Réfugiées par l'Éducation",
      heroDesc: "Soutenir les filles réfugiées africaines avec l'éducation, les bourses et les espaces sûrs à travers l'Afrique de l'Est.",
      donateNow: "Faire un don maintenant"
    }
  };

  // Get saved language or default to English
  const savedLanguage = localStorage.getItem("selectedLanguage") || "en";
  
  // Function to handle language change
  function handleLanguageChange(selectedLang) {
    localStorage.setItem("selectedLanguage", selectedLang);
    applyLanguage(selectedLang);
    showLanguageFeedback(selectedLang);
    
    // Sync both selectors
    if (languageSelector) languageSelector.value = selectedLang;
    if (languageSelectorMobile) languageSelectorMobile.value = selectedLang;
  }

  if (languageSelector) {
    languageSelector.value = savedLanguage;
    languageSelector.addEventListener("change", (e) => {
      handleLanguageChange(e.target.value);
    });
  }

  if (languageSelectorMobile) {
    languageSelectorMobile.value = savedLanguage;
    languageSelectorMobile.addEventListener("change", (e) => {
      handleLanguageChange(e.target.value);
    });
  }
  
  // Apply saved language on page load
  applyLanguage(savedLanguage);

  function applyLanguage(lang) {
    const t = translations[lang] || translations.en;

    // Update any element explicitly marked for translation
    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const key = el.getAttribute("data-i18n");
      if (!key) return;
      if (Object.prototype.hasOwnProperty.call(t, key)) {
        el.textContent = t[key];
      }
    });

    // Update hero section
    const heroTitle = document.querySelector("#home h1");
    const heroDesc = document.querySelector("#home p");
    if (heroTitle) heroTitle.textContent = t.heroTitle;
    if (heroDesc) heroDesc.textContent = t.heroDesc;

    // Update direction for RTL languages
    if (lang === "ar") {
      document.documentElement.setAttribute("dir", "rtl");
      document.documentElement.setAttribute("lang", "ar");
    } else {
      document.documentElement.setAttribute("dir", "ltr");
      document.documentElement.setAttribute("lang", lang);
    }
  }

  function showLanguageFeedback(lang) {
    // Create a temporary notification
    const selector = languageSelector || languageSelectorMobile;
    const chosenLabel = selector ? selector.options[selector.selectedIndex]?.text : lang;
    const notification = document.createElement("div");
    notification.className = "fixed top-20 right-4 bg-brandBlue text-white px-6 py-3 rounded-lg shadow-lg z-50 flex items-center gap-2";
    notification.innerHTML = `
      <i class="fas fa-check-circle"></i>
      <span>Language changed to ${chosenLabel}</span>
    `;
    document.body.appendChild(notification);

    // Remove after 3 seconds
    setTimeout(() => {
      notification.style.opacity = "0";
      notification.style.transition = "opacity 0.3s";
      setTimeout(() => notification.remove(), 300);
    }, 3000);
  }
});