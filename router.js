const routes = {
    "/" : {file: "/pages/home.html", title: "Maxime Santarelli"},
    "/home" : {file: "/pages/home.html", title: "Maxime Santarelli"},
    "/project" : {file: "/pages/projects.html", title: "Projects"},
};

const error404route = { file: "/404.html", title: "Error 404 | Page not found"};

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
        if (typeof initPage === "function") initPage();
    } catch(err) {
        app.innerHTML = "<p>impossible de charger la page</p>";
    }
}


function navigateTo(url) {
    if (url !== window.location.pathname) {
        window.history.pushState(null, "", url);
        render();
    }
}


window.addEventListener("popstate", render);
document.addEventListener("DOMContentLoaded", render);