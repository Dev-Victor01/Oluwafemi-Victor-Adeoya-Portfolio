# Oluwafemi Victor Adeoya — Portfolio

## Run locally

1. Open this project folder in your terminal.
2. Run `npm install`.
3. Run `npm run dev` to rebuild Tailwind CSS and keep it watching for changes.
4. Open `src/index.html` with a local development server (for example, VS Code Live Server).

For a production CSS build, run `npm run build`.

## Managing portfolio projects

All project information is kept in **`src/js/projects.js`** in the `window.PORTFOLIO_PROJECTS` array.

To add a project:

1. Open `src/js/projects.js`.
2. Copy one project object and paste the copy at the **top** of the array.
3. Update its `id`, `name`, `description`, `status`, `image`, `imageAlt`, `technologies`, `liveUrl`, and `githubUrl`.
4. Save the file and keep the Tailwind watcher running.

Use `status: "completed"` for completed work or `status: "in-progress"` for work still being built. Use a unique `id` for every project.

- The homepage automatically displays only the first **three** projects in the array.
- The Projects page (`src/projects.html`) automatically displays **all** projects.
- Both pages have working All Projects, Completed, and In Progress filters.
- To change the order of the featured projects, reorder the objects in the array.
- Put each laptop-and-phone mockup image in `src/images/` and set its relative path in the project's `image` property. For example: `./images/my-project-mockup.png`.
- If a project has no mockup yet, leave `image` as an empty string; a Coming Soon preview will appear.

## Before publishing

- Add your CV PDF to `src/assets/` with the filename `Oluwafemi-Victor-CV.pdf` if you want the resume links to work.
- The contact form uses EmailJS. Its template should include `from_name`, `from_email`, `subject`, and `message`.
