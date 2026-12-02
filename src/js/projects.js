/*
  PROJECT CATALOGUE
  Add new projects to the TOP of this array. The first three projects are
  automatically featured on index.html; every project appears on projects.html.
  status must be "completed" or "in-progress".
*/
window.PORTFOLIO_PROJECTS = [
    {
    id: "Study Match",
    name: "Study Match",
    description: "A student collaboration platform that helps students find compatible study partners.",
    status: "in-progress",
    image: "",
    imageAlt: "",
    technologies: ["HTML", "CSS", "JavaScript", "Tailwind CSS"],
    liveUrl: "",
    githubUrl: ""
  },
  {
    id: "reen-bank",
    name: "Reen Bank",
    description: "A modern banking dashboard with a clean interface, account overview and responsive layouts for desktop and mobile.",
    status: "completed",
    image: "./images/Reen Bank Dashboard.png",
    imageAlt: "Reen Bank laptop and mobile dashboard mockup",
    technologies: ["HTML", "CSS", "JavaScript", "Tailwind CSS"],
    liveUrl: "https://reen-bank-src-ruddy.vercel.app/",
    githubUrl: "https://github.com/Dev-Victor01"
  },
  {
    id: "shop-co",
    name: "Shop Co",
    description: "An e-commerce website featuring a modern shopping interface, clean product presentation and responsive design.",
    status: "completed",
    image: "./images/SHOP.CO Fashion Devices Mockup.png",
    imageAlt: "Shop Co laptop and mobile website mockup",
    technologies: ["HTML", "CSS", "JavaScript", "Tailwind CSS"],
    liveUrl: "https://shop-co-rose-nu.vercel.app/",
    githubUrl: "https://github.com/Dev-Victor01"
  },
  {
    id: "upcoming-project",
    name: "Upcoming Project",
    description: "A new project is currently in development. Check back soon to see the finished experience.",
    status: "in-progress",
    image: "",
    imageAlt: "",
    technologies: [""],
    liveUrl: "",
    githubUrl: ""
  }
];

(() => {
  const projects = window.PORTFOLIO_PROJECTS || [];
  const isProjectsPage = window.location.pathname.endsWith("/projects.html") ||
    window.location.pathname.endsWith("projects.html");

  const escapeHTML = (value = "") => String(value).replace(/[&<>"']/g, (char) => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
  })[char]);

  const projectCard = (project) => {
    const completed = project.status === "completed";
    const statusLabel = completed ? "Completed" : "In Progress";
    const image = project.image
      ? `<img src="${escapeHTML(project.image)}" alt="${escapeHTML(project.imageAlt || project.name)}" loading="lazy" class="h-full w-full object-cover p-0 transition duration-500 group-hover:scale-[1.05]">`
      : `<div class="flex h-full flex-col items-center justify-center gap-3 text-gray-500"><i class="fa-solid fa-laptop-code text-5xl" aria-hidden="true"></i><span class="text-sm font-semibold tracking-widest">COMING SOON</span></div>`;
    const tech = (project.technologies || []).map(item =>
      `<span class="rounded-md bg-blue-500/10 px-3 py-1 text-xs font-medium text-blue-300">${escapeHTML(item)}</span>`
    ).join("");
    const links = [
      project.liveUrl ? `<a href="${escapeHTML(project.liveUrl)}" target="_blank" rel="noopener noreferrer" class="inline-flex items-center gap-2 text-sm font-semibold text-blue-400 transition hover:text-blue-300">Live Demo <i class="fa-solid fa-arrow-up-right-from-square text-xs" aria-hidden="true"></i></a>` : "",
      project.githubUrl ? `<a href="${escapeHTML(project.githubUrl)}" target="_blank" rel="noopener noreferrer" class="inline-flex items-center gap-2 text-sm font-semibold text-gray-300 transition hover:text-white">GitHub <i class="fa-brands fa-github" aria-hidden="true"></i></a>` : ""
    ].filter(Boolean).join("");

    return `
      <article class="group flex h-full flex-col overflow-hidden rounded-2xl border border-gray-800 bg-gray-900 transition duration-300 hover:-translate-y-1 hover:border-blue-500/70" data-project-card data-status="${completed ? "completed" : "in-progress"}">
        <div class="relative flex aspect-[16/10] items-center justify-center overflow-hidden bg-gradient-to-br from-gray-800 via-gray-900 to-gray-950">
          ${image}
          <span class="absolute right-4 top-4 rounded-full border px-3 py-1 text-xs font-semibold ${completed ? "border-emerald-500/30 bg-emerald-500/10 text-emerald-300" : "border-amber-500/30 bg-amber-500/10 text-amber-300"}">${statusLabel}</span>
        </div>
        <div class="flex flex-1 flex-col p-6">
          <h3 class="mb-3 text-xl font-bold text-white">${escapeHTML(project.name)}</h3>
          <p class="mb-5 flex-1 text-sm leading-7 text-gray-400">${escapeHTML(project.description)}</p>
          <div class="mb-6 flex flex-wrap gap-2">${tech}</div>
          ${links ? `<div class="flex flex-wrap gap-5 border-t border-gray-800 pt-5">${links}</div>` : `<p class="border-t border-gray-800 pt-5 text-sm text-gray-500">Project links will be available when completed.</p>`}
        </div>
      </article>`;
  };

  const render = () => {
    const grid = document.getElementById(isProjectsPage ? "all-projects" : "featured-projects");
    if (!grid) return;

    const displayedProjects = isProjectsPage ? projects : projects.slice(0, 3);
    grid.innerHTML = displayedProjects.map(projectCard).join("");

    const filters = document.querySelectorAll("[data-filter]");
    const emptyState = document.getElementById("featured-empty") || document.getElementById("projects-empty");

    filters.forEach(button => {
      button.addEventListener("click", () => {
        const filter = button.dataset.filter;
        filters.forEach(item => {
          const active = item === button;
          item.classList.toggle("is-active", active);
          item.setAttribute("aria-pressed", String(active));
          item.classList.toggle("bg-blue-600", active);
          item.classList.toggle("border-blue-500", active);
          item.classList.toggle("text-white", active);
          item.classList.toggle("bg-transparent", !active);
          item.classList.toggle("text-gray-300", !active);
        });

        let visibleCount = 0;
        grid.querySelectorAll("[data-project-card]").forEach(card => {
          const visible = filter === "all" || card.dataset.status === filter;
          card.classList.toggle("hidden", !visible);
          if (visible) visibleCount++;
        });
        if (emptyState) emptyState.classList.toggle("hidden", visibleCount > 0);
      });
    });
  };

  document.addEventListener("DOMContentLoaded", render);
})();
