import { pages } from "./pages.js";
import { setState } from "./state.js";
import { initFormLogic } from "./formHandler.js";

export function createRouter() {
  // function to render page content
  const render = (path) => {
    const root = document.getElementById("app");

    // designate the page content based on the path
    let pageKey;
    if (path === "/" || path === "/index.html") {
      pageKey = "home";
    } else {
      pageKey = path.replace("/", "");
    }

    // render the page content or show 404 if not found
    if (pages[pageKey]) {
      root.innerHTML = pages[pageKey]();
      if (pageKey === "contacts") {
        initFormLogic();
      }
    } else {
      root.innerHTML = "<h1> 404 - Сторінка не знайдена </h1>";
    }
  };

  // function to handle navigation
  const navigate = (path) => {
    // History API to change URL without reloading
    window.history.pushState({}, "", path);

    // Update state with the new path
    setState("currentPage", path);

    // Render the new page content
    render(path);
  };

  // Handle browser navigation (back/forward)
  window.addEventListener("click", (e) => {
    // Check if the clicked element is a link with data-link attribute
    const link = e.target.closest("[data-link]");

    if (link) {
      e.preventDefault();
      const path = link.getAttribute("href");
      navigate(path);
    }
  });

  // Handle browser back/forward buttons
  window.addEventListener("popstate", () => {
    render(window.location.pathname);
  });

  // Initial render based on the current URL
  render(window.location.pathname);
}
