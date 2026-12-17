const routes = {
    "/": { file: "./pages/home.html", title: "Maxime Santarelli" },
    "/home": { file: "./pages/home.html", title: "Maxime Santarelli" },
    "/project": { file: "./pages/projects.html", title: "Projects" },
};

const error404route = {
    file: "./pages/404.html",
    title: "Error 404 | Page not found",
};

const app = document.getElementById("app");
const cache = new Map();

async function render() {
    const path = window.location.pathname;
    const route = routes[path] || error404route;

    try {
        let html = cache.get(route.file);
        if (!html) {
            const response = await fetch(route.file);
            if (!response.ok) throw new Error(`HTTP: ${response.status}`);
            html = await response.text();
            cache.set(route.file, html);
        }
        app.innerHTML = html;
        document.title = route.title;
    } catch (err) {
        console.error(err);
        app.innerHTML = "<p>Impossible de charger la page</p>";
    }
}

function navigateTo(url) {
    if (url !== window.location.pathname) {
        window.history.pushState(null, "", url);
        render();
    }
}

document.addEventListener("click", (event) => {
    const link = event.target.closest("[data-link]");
    if (!link) return;

    event.preventDefault();
    navigateTo(link.getAttribute("href"));
});

window.addEventListener("popstate", render);
document.addEventListener("DOMContentLoaded", render);