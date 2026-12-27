async function loadSideProject(path) {
  try {
    const response = await fetch(path);

    if (!response.ok) {
      throw new Error(`Error loading ${path}`);
    }

    const html = await response.text();

    document
      .getElementById("side-projects-container")
      .insertAdjacentHTML("beforeend", html);
  } catch (error) {
    console.error(error);
  }
}

async function initSideProjects() {
  await loadSideProject("components/project-task-manager.html");
}

document.addEventListener("DOMContentLoaded", initSideProjects);
