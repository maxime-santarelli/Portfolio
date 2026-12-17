class Router {
    static #routes = {
        "/": { file: "/pages/home.html", title: "Maxime Santarelli" },
        "/home": { file: "/pages/home.html", title: "Maxime Santarelli" },
        "/project": { file: "/pages/projects.html", title: "Projects" },
    };

    static #error404route = {
        file: "/pages/404.html",
        title: "Error 404 | Page not found",
    };

    #app;
    #cache;

    constructor() {
        this.#app = document.getElementById("app");
        this.#cache = new Map();

        window.addEventListener("popstate", () => this.render());

        if (document.readyState === "loading") {
            document.addEventListener("DOMContentLoaded", () => this.render());
        } else {
            this.render();
        }
    }

    async render() {
        const rawPath = window.location.pathname;
        const path = rawPath.length > 1 ? rawPath.replace(/\/+$/, "") : rawPath;
        const route = Router.#routes[path] || Router.#error404route;

        try {
            let html = this.#cache.get(route.file);
            if (!html) {
                const response = await fetch(route.file);
                if (!response.ok) throw new Error(`HTTP: ${response.status}`);
                html = await response.text();
                this.#cache.set(route.file, html);
            }

            if (this.#app) {
                this.#app.innerHTML = html;
            }
            document.title = route.title;

            if (typeof Main !== "undefined" && typeof Main.startApp === "function") {
                Main.startApp();
            }
        } catch (err) {
            console.error(err);
            if (this.#app) {
                this.#app.innerHTML = "<p>impossible de charger la page</p>";
            }
        }
    }

    navigateTo(url) {
        if (url !== window.location.pathname) {
            window.history.pushState(null, "", url);
            this.render();
        }
    }
}

new Router();