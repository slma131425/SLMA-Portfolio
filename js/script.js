const root = document.documentElement;
const themeToggle = document.getElementById("themeToggle");
const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");
const backToTop = document.getElementById("backToTop");

// 1. Theme preference
const savedTheme = localStorage.getItem("slma-theme");
if (savedTheme === "light" || savedTheme === "dark") root.dataset.theme = savedTheme;

themeToggle?.addEventListener("click", () => {
  const next = root.dataset.theme === "light" ? "dark" : "light";
  root.dataset.theme = next;
  localStorage.setItem("slma-theme", next);
  themeToggle.setAttribute("aria-label", next === "light" ? "Switch to dark theme" : "Switch to light theme");
});

// 2. Mobile navigation
menuToggle?.addEventListener("click", () => {
  const open = navLinks?.classList.toggle("open") ?? false;
  menuToggle.setAttribute("aria-expanded", String(open));
  menuToggle.setAttribute("aria-label", open ? "Close navigation menu" : "Open navigation menu");
});

navLinks?.querySelectorAll("a").forEach(link => link.addEventListener("click", () => {
  navLinks.classList.remove("open");
  menuToggle?.setAttribute("aria-expanded", "false");
}));

// 3. Typing text animation
const typedText = document.getElementById("typedText");
const phrases = ["Aspiring IT Professional", "BICT Undergraduate", "Future Software Developer"];
let phraseIndex = 0;
let charIndex = phrases[0].length;
let deleting = false;

function typePhrase() {
  if (!typedText || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  const current = phrases[phraseIndex];
  if (!deleting) {
    charIndex++;
    typedText.textContent = current.slice(0, charIndex);
    if (charIndex >= current.length) {
      deleting = true;
      setTimeout(typePhrase, 1300);
      return;
    }
  } else {
    charIndex--;
    typedText.textContent = current.slice(0, charIndex);
    if (charIndex <= 0) {
      deleting = false;
      phraseIndex = (phraseIndex + 1) % phrases.length;
    }
  }
  setTimeout(typePhrase, deleting ? 45 : 85);
}
setTimeout(typePhrase, 1600);

// 4. Reveal sections on scroll
const revealItems = document.querySelectorAll(".reveal");
if ("IntersectionObserver" in window && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });
  revealItems.forEach(item => observer.observe(item));
} else {
  revealItems.forEach(item => item.classList.add("visible"));
}

// 5. Project filters
const filterButtons = document.querySelectorAll(".filter-button");
const projectCards = document.querySelectorAll(".project-card");
filterButtons.forEach(button => button.addEventListener("click", () => {
  const filter = button.dataset.filter;
  filterButtons.forEach(item => {
    const active = item === button;
    item.classList.toggle("active", active);
    item.setAttribute("aria-pressed", String(active));
  });
  projectCards.forEach(card => {
    card.hidden = filter !== "all" && card.dataset.category !== filter;
  });
}));

// 6. Project screenshot galleries
// These are relative paths. Keep the image files in the matching folders.
const projectGalleries = {
  motors: [
    "assets/images/projects/sm-motors/ad.png",
    "assets/images/projects/sm-motors/cs.png",
    "assets/images/projects/sm-motors/sh.png"
  ],
  books: [
    "assets/images/projects/smart-bookshelf/book.jpeg"
  ],
  portfolio: [
    "assets/images/projects/portfolio/home.png",
    "assets/images/projects/portfolio/about.png"
  ]
};

document.querySelectorAll(".project-gallery").forEach(gallery => {
  const key = gallery.dataset.gallery;
  const imagePaths = projectGalleries[key] || [];
  const cardArtwork = gallery.closest(".project-art");
  const image = gallery.querySelector(".gallery-image");
  const previous = gallery.querySelector(".gallery-prev");
  const next = gallery.querySelector(".gallery-next");
  const dotsContainer = gallery.querySelector(".gallery-dots");

  if (!imagePaths.length || !cardArtwork || !image || !previous || !next || !dotsContainer) return;

  let currentIndex = 0;
  cardArtwork.classList.add("has-images");

  function showImage(index) {
    currentIndex = (index + imagePaths.length) % imagePaths.length;
    image.src = imagePaths[currentIndex];
    image.alt = `${key} project screenshot ${currentIndex + 1}`;
    [...dotsContainer.children].forEach((dot, dotIndex) => {
      dot.setAttribute("aria-current", String(dotIndex === currentIndex));
    });
    previous.disabled = imagePaths.length < 2;
    next.disabled = imagePaths.length < 2;
  }

  imagePaths.forEach((_, index) => {
    const dot = document.createElement("button");
    dot.type = "button";
    dot.className = "gallery-dot";
    dot.setAttribute("aria-label", `Show screenshot ${index + 1}`);
    dot.setAttribute("aria-current", "false");
    dot.addEventListener("click", () => showImage(index));
    dotsContainer.append(dot);
  });

  previous.addEventListener("click", () => showImage(currentIndex - 1));
  next.addEventListener("click", () => showImage(currentIndex + 1));
  showImage(0);

  image.addEventListener("error", () => {
    cardArtwork.classList.remove("has-images");
    console.warn(`Could not load project gallery image: ${image.src}`);
  }, { once: true });
});

// 7. Project detail dialog
const projectData = {
  motors: {
    title: "SM Motors Rental Service",
    description: "A vehicle rental management project focused on organising rental operations and sales-related information. The project is being developed; add verified screenshots, completed feature details and repository links when available.",
    technologies: ["C#", "ASP.NET Core", "Entity Framework Core", "PostgreSQL"],
    note: "Status: In development. Do not describe unfinished features as completed."
  },
  books: {
    title: "Smart Bookshelf Organizer",
    description: "An academic smart bookshelf project exploring book organisation through a Flutter application and RFID-enabled hardware. The project uses an ESP32 and RC522 RFID module alongside Firebase services.",
    technologies: ["Flutter", "Dart", "Firebase", "ESP32", "RC522"],
    note: "Add your own project screenshots and explain your personal contribution before final submission."
  },
  portfolio: {
    title: "SLMA Portfolio Website",
    description: "A responsive personal portfolio built to present education, skills, selected projects and professional contact information. It uses a single-page structure and static hosting.",
    technologies: ["HTML5", "CSS3", "JavaScript", "GitHub Pages"],
    note: "Status: In development. Update this status after testing and publishing."
  }
};

const dialog = document.getElementById("projectDialog");
const dialogTitle = document.getElementById("dialogTitle");
const dialogDescription = document.getElementById("dialogDescription");
const dialogTech = document.getElementById("dialogTech");
const dialogNote = document.getElementById("dialogNote");

document.querySelectorAll(".project-details").forEach(button => button.addEventListener("click", () => {
  const data = projectData[button.dataset.project];
  if (!data || !dialog || !dialogTitle || !dialogDescription || !dialogTech || !dialogNote) return;
  dialogTitle.textContent = data.title;
  dialogDescription.textContent = data.description;
  dialogTech.replaceChildren(...data.technologies.map(tech => {
    const tag = document.createElement("span");
    tag.textContent = tech;
    return tag;
  }));
  dialogNote.textContent = data.note;
  dialog.showModal();
}));

document.getElementById("dialogClose")?.addEventListener("click", () => dialog?.close());
dialog?.addEventListener("click", event => {
  if (event.target === dialog) dialog.close();
});


 // 8. Contact form: Formspree integration
const contactForm = document.getElementById("contactForm");
const feedback = document.getElementById("formFeedback");

contactForm?.addEventListener("submit", async (event) => {
  event.preventDefault();

  const name = contactForm.elements.name.value.trim();
  const email = contactForm.elements.email.value.trim();
  const message = contactForm.elements.message.value.trim();

  const submitButton = contactForm.querySelector(
    'button[type="submit"]'
  );

  const originalButtonText = submitButton.innerHTML;

  const emailValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

  if (!name || !email || !message) {
    feedback.textContent = "Please complete all fields.";
    return;
  }

  if (name.length < 2) {
    feedback.textContent = "Please enter your full name.";
    return;
  }

  if (!emailValid) {
    feedback.textContent = "Please enter a valid email address.";
    return;
  }

  if (message.length < 10) {
    feedback.textContent = "Message must contain at least 10 characters.";
    return;
  }

  submitButton.disabled = true;
  submitButton.textContent = "Sending...";
  feedback.textContent = "Sending your message...";

  try {
    const response = await fetch(contactForm.action, {
      method: "POST",
      body: new FormData(contactForm),
      headers: {
        Accept: "application/json"
      }
    });

    if (response.ok) {
      feedback.textContent =
        "Thank you! Your message has been sent successfully.";

      contactForm.reset();
    } else {
      const result = await response.json().catch(() => ({}));

      feedback.textContent =
        result.errors?.map(error => error.message).join(", ") ||
        "Unable to send your message. Please try again.";
    }

  } catch (error) {
    feedback.textContent =
      "Network error. Please check your internet connection and try again.";
  } finally {
    submitButton.disabled = false;
    submitButton.innerHTML = originalButtonText;
  }
});


// 9. Back to top and footer year
window.addEventListener("scroll", () => {
  backToTop?.classList.toggle("visible", window.scrollY > 500);
});
backToTop?.addEventListener("click", () => window.scrollTo({ top: 0, behavior: "smooth" }));

const yearElement = document.getElementById("year");
if (yearElement) yearElement.textContent = new Date().getFullYear();
