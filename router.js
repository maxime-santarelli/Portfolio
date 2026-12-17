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

function getBasePath() {
    const scriptSrc = document.currentScript?.getAttribute("src") || "";
    if (scriptSrc.startsWith("/") && scriptSrc !== "/router.js") {
        return scriptSrc.replace(/\/router\.js$/, "");
    }
    const parts = window.location.pathname.split("/").filter(Boolean);
    return window.location.hostname.endsWith("github.io") && parts.length > 0
        ? `/${parts[0]}`
        : "";
}

const basePath = getBasePath();

function getRoutePath() {
    let pathname = window.location.pathname;
    if (basePath && pathname.startsWith(basePath)) {
        pathname = pathname.slice(basePath.length) || "/";
    }
    return pathname;
}

async function render() {
    const path = getRoutePath();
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

function navigateTo(to) {
    const cleanRoute = to.startsWith("/") ? to : `/${to}`;
    const fullUrl = `${basePath}${cleanRoute}`;

    if (fullUrl !== window.location.pathname) {
        window.history.pushState(null, "", fullUrl);
        render();
    }
}

document.addEventListener("click", (event) => {
    const link = event.target.closest("a[data-link]");
    if (!link) return;

    const href = link.getAttribute("href");
    if (!href || href.startsWith("#") || href.startsWith("http")) return;

    event.preventDefault();
    navigateTo(href);
});

window.addEventListener("popstate", render);
window.addEventListener("DOMContentLoaded", render);