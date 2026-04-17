import { pages } from "./pages.js";
import { setState } from "./state.js";
import { initFormLogic } from "./formHandler.js";

// function to create a router
export function createRouter() {
  const render = (path) => {
    const root = document.getElementById("app");
    const repoName = "/wi-p5";

    let cleanPath = path.replace(repoName, "");

    // designate the page content based on the path
    let pageKey;
    if (cleanPath === "" || cleanPath === "/" || cleanPath === "/index.html") {
      pageKey = "home";
    } else {
      pageKey = cleanPath.replace("/", "");
    }

    // render the page content if it exists, otherwise show 404
    if (pages[pageKey]) {
      root.innerHTML = pages[pageKey]();
      if (pageKey === "contacts") {
        initFormLogic();
      }
    } else {
      root.innerHTML = "<h1> 404 - Сторінка не знайдена </h1>";
    }
  };

  const navigate = (path) => {
    window.history.pushState({}, "", path);
    setState("currentPage", path);
    render(path);
  };

  window.addEventListener("click", (e) => {
    const link = e.target.closest("[data-link]");
    if (link) {
      e.preventDefault();
      const path = link.getAttribute("href");
      navigate(path);
    }
  });

  window.addEventListener("popstate", () => {
    render(window.location.pathname);
  });

  render(window.location.pathname);
}
