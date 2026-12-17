class Router {

    static #routes = {
        "/" : {file: "/pages/home.html", title: "Maxime Santarelli"},
        "/home" : {file: "/pages/home.html", title: "Maxime Santarelli"},
        "/project" : {file: "/pages/projects.html", title: "Projects"},
    };

    static #error404route = { file: "/404.html", title: "Error 404 | Page not found"};
    static #app = document.getElementById("app");
    #cache;


    // BUILDER
    constructor() {
        this.#cache = new Map();
        window.addEventListener("popstate", this.render);
        document.addEventListener("DOMContentLoaded", this.render);
        Main.startApp();
    }


    // GETTERS


    // SETTERS


    // METHODS
    async render() {
        const path = window.location.pathname;
        const route = this.#routes[path] || this.#error404route;

        try {
            let html = this.#cache.get(route.file);
            if (!html) {
                const response = await fetch(route.file);
                if (!response.ok) throw new Error(`HTTP: ${response.status}`);
                html = await response.text();
                this.#cache.set(route.file, html);
            }
            this.#app.innerHTML = html;
            document.title = route.title;
        } catch(err) {
            this.#app.innerHTML = "<p>impossible de charger la page</p>";
        }
    }

    navigateTo(url) {
        if (url !== window.location.pathname) {
            window.history.pushState(null, "", url);
            this.render()
        }
    }
}


new Router();





