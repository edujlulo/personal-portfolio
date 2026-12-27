async function loadMainProject(path) {
  try {
    const response = await fetch(path);

    if (!response.ok) {
      throw new Error(`Error loading ${path}`);
    }

    const html = await response.text();

    const container = document.getElementById("main-projects-container");

    container.insertAdjacentHTML("beforeend", html);
    return container.lastElementChild;
  } catch (error) {
    console.error(error);
  }
}

async function initProjects() {
  const ipm = await loadMainProject("components/project-ipm.html");
  if (ipm) {
    import("./ipmGallery.js")
      .then(({ initIpmGallery }) => initIpmGallery(ipm))
      .catch((error) => console.error(error));
  }

  await loadMainProject("components/project-echosoft.html");
  await loadMainProject("components/project-samivet.html");
}

document.addEventListener("DOMContentLoaded", initProjects);
