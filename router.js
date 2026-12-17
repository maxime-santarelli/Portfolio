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

function getHashPath() {
    // "#/home" -> "/home", "" ou "#" -> "/"
    const raw = window.location.hash.replace(/^#/, "");
    return raw || "/";
}

async function render() {
    const path = getHashPath();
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


window.addEventListener("hashchange", render);
window.addEventListener("DOMContentLoaded", render);