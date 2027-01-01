export function setupProjects() {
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

  const projectCards = [...document.querySelectorAll("[data-project-open]")];
  for (const button of document.querySelectorAll("[data-featured-project]")) {
    const card = projectCards.find(item => item.dataset.projectOpen === button.dataset.featuredProject);
    if (!card) continue;

    button.addEventListener("click", () => {
      document.querySelector('[data-nav-link="projects"]').click();
      card.focus({ preventScroll: true });
      card.click();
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
}
