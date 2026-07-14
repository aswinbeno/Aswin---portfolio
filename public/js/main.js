const apiRoot = "/api";

async function fetchProjects() {
  const response = await fetch(`${apiRoot}/projects`);
  return response.json();
}

async function fetchProject(id) {
  const response = await fetch(`${apiRoot}/projects/${id}`);
  if (!response.ok) {
    throw new Error("Project not found");
  }
  return response.json();
}

function getQueryParam(key) {
  return new URLSearchParams(window.location.search).get(key);
}

async function renderProjectsPage() {
  const container = document.querySelector(".project-grid");
  if (!container) return;

  const projects = await fetchProjects();
  container.innerHTML = projects
    .map(
      (project) => `
      <article class="project-card card">
        <img src="${project.image}" alt="${project.title}" />
        <div>
          <span class="badge">${project.stack}</span>
          <h3>${project.title}</h3>
          <p>${project.summary}</p>
        </div>
        <div class="project-actions">
          <a href="project.html?id=${project.id}">View details</a>
          <a href="${project.github}" target="_blank" rel="noreferrer">GitHub</a>
        </div>
      </article>
    `
    )
    .join("");
}

async function renderProjectDetailPage() {
  const container = document.querySelector(".project-detail");
  if (!container) return;
  const id = getQueryParam("id");
  if (!id) {
    container.innerHTML = `<p>Project ID missing.</p>`;
    return;
  }

  try {
    const project = await fetchProject(id);
    container.innerHTML = `
      <div class="card">
        <img src="${project.image}" alt="${project.title}" />
        <span class="badge">${project.stack}</span>
        <h1>${project.title}</h1>
        <p>${project.description}</p>
        <ul class="feature-list">
          ${project.highlights.map((item) => `<li>${item}</li>`).join("")}
        </ul>
        <div class="project-actions">
          <a href="${project.github}" target="_blank" rel="noreferrer">GitHub</a>
          <a href="${project.live}" target="_blank" rel="noreferrer">Live demo</a>
          <a href="projects.html">Back to projects</a>
        </div>
      </div>
    `;
  } catch (error) {
    container.innerHTML = `<div class="card"><p>${error.message}</p><a href="projects.html">Back to projects</a></div>`;
  }
}

function initContactForm() {
  const form = document.querySelector("#contact-form");
  if (!form) return;

  form.addEventListener("submit", async (event) => {
    event.preventDefault();
    const status = document.querySelector(".contact-status");
    const data = {
      name: form.name.value.trim(),
      email: form.email.value.trim(),
      message: form.message.value.trim()
    };

    status.textContent = "Sending message...";
    try {
      const response = await fetch(`${apiRoot}/contact`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data)
      });
      const result = await response.json();
      if (!response.ok) throw new Error(result.error || "Failed to send message.");
      status.textContent = result.message;
      form.reset();
    } catch (error) {
      status.textContent = error.message;
    }
  });
}

window.addEventListener("DOMContentLoaded", () => {
  renderProjectsPage();
  renderProjectDetailPage();
  initContactForm();
});
