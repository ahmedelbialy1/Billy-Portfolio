'use strict';



// element toggle function
const elementToggleFunc = function (elem) { elem.classList.toggle("active"); }



// sidebar variables
const sidebar = document.querySelector("[data-sidebar]");
const sidebarBtn = document.querySelector("[data-sidebar-btn]");

// sidebar toggle functionality for mobile
sidebarBtn.addEventListener("click", function () { elementToggleFunc(sidebar); });




// testimonials variables
const testimonialsItem = document.querySelectorAll("[data-testimonials-item]");
const modalContainer = document.querySelector("[data-modal-container]");
const modalCloseBtn = document.querySelector("[data-modal-close-btn]");
const overlay = document.querySelector("[data-overlay]");

// modal variable
const modalImg = document.querySelector("[data-modal-img]");
const modalTitle = document.querySelector("[data-modal-title]");
const modalText = document.querySelector("[data-modal-text]");

// modal toggle function
const testimonialsModalFunc = function () {
  modalContainer.classList.toggle("active");
  overlay.classList.toggle("active");
}

// add click event to all modal items
for (let i = 0; i < testimonialsItem.length; i++) {

  testimonialsItem[i].addEventListener("click", function () {

    modalImg.src = this.querySelector("[data-testimonials-avatar]").src;
    modalImg.alt = this.querySelector("[data-testimonials-avatar]").alt;
    modalTitle.innerHTML = this.querySelector("[data-testimonials-title]").innerHTML;
    modalText.innerHTML = this.querySelector("[data-testimonials-text]").innerHTML;

    testimonialsModalFunc();

  });

}

// add click event to modal close button
modalCloseBtn.addEventListener("click", testimonialsModalFunc);
overlay.addEventListener("click", testimonialsModalFunc);



// custom select variables
const select = document.querySelector("[data-select]");
const selectItems = document.querySelectorAll("[data-select-item]");
const selectValue = document.querySelector("[data-selecct-value]");
const filterBtn = document.querySelectorAll("[data-filter-btn]");

select.addEventListener("click", function () { elementToggleFunc(this); });

// add event in all select items
for (let i = 0; i < selectItems.length; i++) {
  selectItems[i].addEventListener("click", function () {

    let selectedValue = this.innerText.toLowerCase();
    selectValue.innerText = this.innerText;
    elementToggleFunc(select);
    filterFunc(selectedValue);

  });
}

// filter variables
const filterItems = document.querySelectorAll("[data-filter-item]");

const filterFunc = function (selectedValue) {

  for (let i = 0; i < filterItems.length; i++) {

    if (selectedValue === "all") {
      filterItems[i].classList.add("active");
    } else if (selectedValue === filterItems[i].dataset.category) {
      filterItems[i].classList.add("active");
    } else {
      filterItems[i].classList.remove("active");
    }

  }

}

// add event in all filter button items for large screen
let lastClickedBtn = filterBtn[0];

for (let i = 0; i < filterBtn.length; i++) {

  filterBtn[i].addEventListener("click", function () {

    let selectedValue = this.innerText.toLowerCase();
    selectValue.innerText = this.innerText;
    filterFunc(selectedValue);

    lastClickedBtn.classList.remove("active");
    this.classList.add("active");
    lastClickedBtn = this;

  });

}



// contact form variables
const form = document.querySelector("[data-form]");
const formInputs = document.querySelectorAll("[data-form-input]");
const formBtn = document.querySelector("[data-form-btn]");

// add event to all form input field
for (let i = 0; i < formInputs.length; i++) {
  formInputs[i].addEventListener("input", function () {

    // check form validation
    if (form.checkValidity()) {
      formBtn.removeAttribute("disabled");
    } else {
      formBtn.setAttribute("disabled", "");
    }

  });
}



// page navigation variables
const navigationLinks = document.querySelectorAll("[data-nav-link]");
const pages = document.querySelectorAll("[data-page]");

// add event to all nav link
// NOTE: this used to index into navigationLinks[i] using the *inner* loop's
// index (which walks over `pages`), so it broke as soon as the number of
// nav buttons and the number of page sections stopped matching 1-to-1
// (there's a "projects" page here with no matching count) — it would throw
// once it reached an index navigationLinks doesn't have, and that error
// aborted the click handler *before* window.scrollTo(0, 0) ran. That's why
// switching tabs sometimes kept your old scroll position instead of
// jumping to the top, and why the back-to-top button didn't behave
// consistently across pages. Rewritten to match by the clicked link itself.
navigationLinks.forEach(function (link) {
  link.addEventListener("click", function () {
    const targetPage = this.innerHTML.trim().toLowerCase();

    pages.forEach(function (page) {
      page.classList.toggle("active", page.dataset.page === targetPage);
    });

    navigationLinks.forEach(function (navLink) {
      navLink.classList.toggle("active", navLink === link);
    });

    window.scrollTo(0, 0);
  });
});



// animate + glow skill bars, each one triggered the moment it enters view
const skillFills = document.querySelectorAll(".skill-progress-fill");

skillFills.forEach(function (fill) {
  // lock in the intended width, then start collapsed so we can animate it in
  const targetWidth = fill.getAttribute("data-width") || fill.style.width;
  fill.setAttribute("data-width", targetWidth);
  fill.style.width = "0%";
});

const runSkillFill = function (fill) {
  const targetWidth = fill.getAttribute("data-width");
  requestAnimationFrame(function () {
    setTimeout(function () {
      fill.style.width = targetWidth;
      fill.classList.add("is-glowing");
    }, 80);
  });
};

if ("IntersectionObserver" in window) {

  const skillObserver = new IntersectionObserver(function (entries, observer) {
    entries.forEach(function (entry) {
      if (entry.isIntersecting) {
        runSkillFill(entry.target);
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.4 });

  skillFills.forEach(function (fill) { skillObserver.observe(fill); });

} else {
  // fallback for browsers without IntersectionObserver support
  skillFills.forEach(runSkillFill);
}

// resume tab is "display: none" until clicked, so bars inside it can't be
// observed until then — re-check visibility right when the tab opens
for (let i = 0; i < navigationLinks.length; i++) {
  navigationLinks[i].addEventListener("click", function () {
    if (this.innerHTML.toLowerCase() === "resume") {
      skillFills.forEach(function (fill) {
        if (!fill.classList.contains("is-glowing")) { runSkillFill(fill); }
      });
    }
  });
}



// gentle reveal-on-scroll animation for content blocks
const revealTargets = document.querySelectorAll(
  ".service-item, .timeline-item, .blog-post-item"
);

if ("IntersectionObserver" in window) {

  const revealObserver = new IntersectionObserver(function (entries, observer) {
    entries.forEach(function (entry) {
      if (entry.isIntersecting) {
        entry.target.classList.add("reveal-visible");
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.15 });

  revealTargets.forEach(function (el) {
    el.classList.add("reveal-hidden");
    revealObserver.observe(el);
  });

}


/* intro loader: type the name, animate progress, then reveal with a curtain effect */
const introLoader = document.querySelector("#intro-loader");

if (introLoader) {
  const fillEl = document.querySelector("#intro-loader-fill");
  const percentEl = document.querySelector("#intro-loader-percent");
  const nameTextEl = document.querySelector("#intro-loader-name-text");
  const fullName = "Ahmed Elbialy";
  const startTime = Date.now();
  const minDisplayMs = 1300;
  let progress = 0;
  let finished = false;
  let rafId = null;

  const setProgress = function (value) {
    progress = value;
    if (fillEl) fillEl.style.width = progress + "%";
    if (percentEl) percentEl.textContent = Math.round(progress) + "%";
  };

  const tick = function () {
    if (finished) return;
    progress += (90 - progress) * 0.045 + 0.12;
    if (progress > 90) progress = 90;
    setProgress(progress);
    rafId = requestAnimationFrame(tick);
  };
  rafId = requestAnimationFrame(tick);

  if (nameTextEl) {
    let charIndex = 0;
    const typeChar = function () {
      charIndex += 1;
      nameTextEl.textContent = fullName.slice(0, charIndex);
      if (charIndex < fullName.length) {
        setTimeout(typeChar, 55);
      }
    };
    setTimeout(typeChar, 120);
  }

  const reveal = function () {
    if (rafId) cancelAnimationFrame(rafId);
    setProgress(100);
    if (nameTextEl) nameTextEl.textContent = fullName;

    setTimeout(function () {
      introLoader.classList.add("loaded");
      setTimeout(function () {
        introLoader.style.display = "none";
      }, 1100);
    }, 300);
  };

  const finishLoading = function () {
    if (finished) return;
    finished = true;
    const elapsed = Date.now() - startTime;
    const remaining = Math.max(0, minDisplayMs - elapsed);
    setTimeout(reveal, remaining);
  };

  window.addEventListener("load", finishLoading);
  setTimeout(finishLoading, 3200);
}


/* scroll progress bar */
const scrollProgressEl = document.querySelector("#scroll-progress");

if (scrollProgressEl) {
  const updateScrollProgress = function () {
    const scrollTop = window.scrollY || document.documentElement.scrollTop;
    const docHeight = document.documentElement.scrollHeight - document.documentElement.clientHeight;
    const percent = docHeight > 0 ? (scrollTop / docHeight) * 100 : 0;
    scrollProgressEl.style.width = percent + "%";
  };

  document.addEventListener("scroll", updateScrollProgress, { passive: true });
  window.addEventListener("resize", updateScrollProgress);
  updateScrollProgress();
}


/* back-to-top button: shows after scrolling down, scrolls smoothly to top */
const backToTopBtn = document.querySelector("#back-to-top");

if (backToTopBtn) {
  const toggleBackToTop = function () {
    const scrollTop = window.scrollY || document.documentElement.scrollTop;
    backToTopBtn.classList.toggle("show", scrollTop > 400);
  };

  document.addEventListener("scroll", toggleBackToTop, { passive: true });
  toggleBackToTop();

  backToTopBtn.addEventListener("click", function () {
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    window.scrollTo({ top: 0, behavior: reduceMotion ? "auto" : "smooth" });
  });
}


const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const isFinePointer = window.matchMedia("(pointer: fine)").matches;

/* ---------------------------------------------------------------- */
/* magnetic buttons: social icons drift toward the cursor as it nears */
/* ---------------------------------------------------------------- */
const magneticEls = document.querySelectorAll(".social-item .social-link");

if (magneticEls.length && isFinePointer && !prefersReducedMotion) {

  const magnetRadius = 55;   // how close the cursor needs to be, in px
  const magnetStrength = 0.4; // 0-1, how far the icon travels toward the cursor

  document.addEventListener("mousemove", function (e) {
    magneticEls.forEach(function (el) {
      const rect = el.getBoundingClientRect();
      const centerX = rect.left + rect.width / 2;
      const centerY = rect.top + rect.height / 2;
      const dx = e.clientX - centerX;
      const dy = e.clientY - centerY;
      const distance = Math.hypot(dx, dy);

      if (distance < magnetRadius) {
        const pull = (1 - distance / magnetRadius) * magnetStrength;
        el.style.transform = "translate(" + (dx * pull) + "px, " + (dy * pull) + "px)";
      } else {
        el.style.transform = "";
      }
    });
  }, { passive: true });

}


/* ---------------------------------------------------------------- */
/* tilt effect: project cards lean slightly toward the cursor        */
/* ---------------------------------------------------------------- */
const tiltEls = document.querySelectorAll(".project-item > a, .blog-post-item > a");

if (tiltEls.length && isFinePointer && !prefersReducedMotion) {

  const tiltMax = 7; // max rotation in degrees, kept subtle on purpose

  tiltEls.forEach(function (card) {
    card.style.transformStyle = "preserve-3d";

    card.addEventListener("mousemove", function (e) {
      const rect = card.getBoundingClientRect();
      const px = (e.clientX - rect.left) / rect.width;  // 0-1 across the card
      const py = (e.clientY - rect.top) / rect.height;

      const rotateY = (px - 0.5) * tiltMax * 2;
      const rotateX = (0.5 - py) * tiltMax * 2;

      card.style.transform =
        "perspective(700px) rotateX(" + rotateX + "deg) rotateY(" + rotateY + "deg) scale3d(1.02, 1.02, 1.02)";
    });

    card.addEventListener("mouseleave", function () {
      card.style.transform = "perspective(700px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)";
    });
  });

}


/* ---------------------------------------------------------------- */
/* particle burst: a small spark of dots on click, kept to a few     */
/* high-value spots so it stays a nice touch rather than noise       */
/* ---------------------------------------------------------------- */
const burstTargets = document.querySelectorAll(".social-item .social-link, .project-item > a, .blog-post-item > a");

const spawnParticleBurst = function (x, y) {
  const particleCount = 8;

  for (let i = 0; i < particleCount; i++) {
    const particle = document.createElement("span");
    particle.className = "burst-particle";
    particle.style.left = x + "px";
    particle.style.top = y + "px";
    document.body.appendChild(particle);

    const angle = (Math.PI * 2 * i) / particleCount + Math.random() * 0.4;
    const distance = 26 + Math.random() * 22;
    const endX = Math.cos(angle) * distance;
    const endY = Math.sin(angle) * distance;

    const animation = particle.animate(
      [
        { transform: "translate(-50%, -50%) scale(1)", opacity: 1 },
        { transform: "translate(" + (endX - 50) + "%, " + (endY - 50) + "%) scale(0)", opacity: 0 }
      ],
      { duration: 550, easing: "cubic-bezier(0.2, 0.8, 0.3, 1)" }
    );

    animation.onfinish = function () { particle.remove(); };
  }
};

if (burstTargets.length && !prefersReducedMotion) {
  burstTargets.forEach(function (el) {
    el.addEventListener("click", function (e) {
      spawnParticleBurst(e.clientX, e.clientY);
    });
  });
}


/* ---------------------------------------------------------------- */
/* typewriter role text under the name: types, pauses, deletes, loops */
/* ---------------------------------------------------------------- */
const roleTypewriterEl = document.querySelector("#role-typewriter");

if (roleTypewriterEl) {

  const roles = ["Software Engineer", "Web Developer"];
  let roleIndex = 0;
  let charIndex = 0;
  let isDeleting = false;

  // start from an empty string so the very first word types itself out
  // from scratch, instead of appearing fully-formed and then erasing
  roleTypewriterEl.textContent = "";

  const typeLoop = function () {
    const currentRole = roles[roleIndex];

    if (isDeleting) {
      charIndex -= 1;
      roleTypewriterEl.textContent = currentRole.slice(0, charIndex);
    } else {
      charIndex += 1;
      roleTypewriterEl.textContent = currentRole.slice(0, charIndex);
    }

    let delay = isDeleting ? 45 : 90;

    if (!isDeleting && charIndex === currentRole.length) {
      delay = 1600; // pause on a fully typed word
      isDeleting = true;
    } else if (isDeleting && charIndex === 0) {
      isDeleting = false;
      roleIndex = (roleIndex + 1) % roles.length;
      delay = 300; // small pause before typing the next word
    }

    setTimeout(typeLoop, delay);
  };

  if (prefersReducedMotion) {
    // respect reduced-motion: just show the first role, no looping animation
    roleTypewriterEl.textContent = roles[0];
  } else {
    setTimeout(typeLoop, 1300); // let the intro loader settle first, then type from scratch
  }

}
