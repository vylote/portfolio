'use strict';



function applyPortfolioConfig({ profile, theme }) {
  const rootStyle = document.documentElement.style;
  for (const [property, value] of Object.entries(theme.cssVariables)) {
    rootStyle.setProperty(property, value);
  }
  rootStyle.setProperty('--font-family', theme.fontFamily);

  if (theme.googleFont) {
    const font = document.createElement('link');
    font.rel = 'stylesheet';
    font.href = 'https://fonts.googleapis.com/css2?' + new URLSearchParams({
      family: theme.googleFont,
      display: 'swap',
    });
    document.head.append(font);
  }

  const field = (key) => document.querySelector(`[data-profile="${key}"]`);
  document.title = `${profile.name} — Portfolio`;

  field('avatar').src = profile.avatar;
  field('avatar').alt = profile.name;
  field('name').textContent = profile.name;
  field('name').title = profile.name;
  field('role').textContent = profile.role;
  field('email').textContent = profile.email;
  field('email').href = `mailto:${profile.email}`;
  field('phone').textContent = profile.phone;
  field('phone').href = `tel:${profile.phone.replace(/[^+\d]/g, '')}`;

  const birthday = field('birthday');
  birthday.dateTime = profile.birthday;
  birthday.textContent = new Intl.DateTimeFormat('en-US', {
    dateStyle: 'long',
    timeZone: 'UTC',
  }).format(new Date(profile.birthday));

  field('location').textContent = profile.location;

  const banner = field('contact-banner');
  if (profile.contactBanner?.src) {
    banner.alt = profile.contactBanner.alt ?? '';
    banner.addEventListener('error', () => { banner.hidden = true; }, { once: true });
    banner.src = profile.contactBanner.src;
    banner.hidden = false;
  }

  field('resume').href = profile.resume;

  const socials = field('socials');
  for (const { label, icon, url } of profile.socials) {
    const item = document.createElement('li');
    item.className = 'social-item';

    const link = document.createElement('a');
    link.className = 'social-link';
    link.href = url;
    link.setAttribute('aria-label', label);

    const graphic = document.createElement('ion-icon');
    graphic.setAttribute('name', icon);
    graphic.setAttribute('aria-hidden', 'true');

    link.append(graphic);
    item.append(link);
    socials.append(item);
  }
}

applyPortfolioConfig(portfolioConfig);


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



// page navigation variables
const navigationLinks = document.querySelectorAll("[data-nav-link]");
const pages = document.querySelectorAll("[data-page]");

// add event to all nav link
for (let i = 0; i < navigationLinks.length; i++) {
  navigationLinks[i].addEventListener("click", function () {

    for (let i = 0; i < pages.length; i++) {
      if (this.innerHTML.toLowerCase() === pages[i].dataset.page) {
        pages[i].classList.add("active");
        navigationLinks[i].classList.add("active");
        navigationLinks[i].setAttribute("aria-current", "page");
        window.scrollTo(0, 0);
      } else {
        pages[i].classList.remove("active");
        navigationLinks[i].classList.remove("active");
        navigationLinks[i].removeAttribute("aria-current");
      }
    }

  });
}

// Portfolio project details and screenshot navigation
const projectDialog = document.querySelector("[data-project-dialog]");
const projectTitle = projectDialog.querySelector("#project-dialog-title");
const projectMedia = projectDialog.querySelector("[data-project-media]");
const projectContent = projectDialog.querySelector("[data-project-content]");
const projectControls = projectDialog.querySelector("[data-project-controls]");
const projectCount = projectDialog.querySelector("[data-project-count]");

let projectSlides = [];
let projectSlideIndex = 0;

function moveProjectSlide(direction) {
  if (projectSlides.length < 2) return;
  projectSlides[projectSlideIndex].hidden = true;
  projectSlideIndex = (projectSlideIndex + direction + projectSlides.length) % projectSlides.length;
  projectSlides[projectSlideIndex].hidden = false;
  projectCount.textContent = `${projectSlideIndex + 1} / ${projectSlides.length}`;
}

for (const button of document.querySelectorAll("[data-project-open]")) {
  button.addEventListener("click", () => {
    const details = button.nextElementSibling.content.cloneNode(true);
    const gallery = details.querySelector(".project-slides");

    projectMedia.replaceChildren();
    if (gallery) projectMedia.append(gallery);
    projectContent.replaceChildren(details);
    projectTitle.textContent = button.querySelector(".project-name").textContent;

    projectSlides = projectMedia.querySelectorAll("img");
    projectSlideIndex = 0;
    projectControls.hidden = projectSlides.length < 2;
    projectCount.textContent = projectSlides.length ? `1 / ${projectSlides.length}` : "";

    projectDialog.showModal();
    projectDialog.scrollTop = 0;
  });
}

projectDialog.querySelector("[data-project-prev]").addEventListener("click", () => moveProjectSlide(-1));
projectDialog.querySelector("[data-project-next]").addEventListener("click", () => moveProjectSlide(1));

projectDialog.addEventListener("keydown", (event) => {
  if (projectSlides.length < 2 || !["ArrowLeft", "ArrowRight"].includes(event.key)) return;
  event.preventDefault();
  moveProjectSlide(event.key === "ArrowLeft" ? -1 : 1);
});

projectDialog.addEventListener("click", (event) => {
  if (event.target === projectDialog) projectDialog.close();
});
