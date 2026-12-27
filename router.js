class Router {
    #routes = {
        "/": { file: "pages/home.html", title: "Maxime Santarelli" },
        "/home": { file: "pages/home.html", title: "Maxime Santarelli" },
        "/project": { file: "pages/projects.html", title: "Projects" },
        "/legal-notice" : {file: "pages/legal-notice.html", title:"Legal Notice"},
        "/resume": {file: "pages/resume.html", title:"resume"}
    };

    #error404route = { file: "404.html", title: "Error 404 | Page not found" };
    #app;
    #requestId = 0;

    constructor() {
        this.#app = document.getElementById("app");
        this.#setEventListeners();
        this.render();
    }

    #setEventListeners() {
        document.addEventListener("click", (event) => {
            const anchor = event.target.closest("a[href^='#']");
            if (!anchor) return;

            const href = anchor.getAttribute("href");

            if (href.startsWith("#/")) return;

            event.preventDefault();
            const targetId = href.slice(1);
            this.#scrollToAnchor(targetId);
        });

        window.addEventListener("hashchange", () => this.render());
    }

    #parseHash() {
        const raw = location.hash.replace(/^#/, "");
        if (!raw) return { path: "/", anchor: null };

        const [pathPart, anchorPart] = raw.split("#");
        const normalizedPath = pathPart.startsWith("/") ? pathPart : `/${pathPart}`;

        return {
            path: normalizedPath || "/",
            anchor: anchorPart || null,
        };
    }

    #scrollToAnchor(id) {
        if (!id) return;
        requestAnimationFrame(() => {
            const element = document.getElementById(id);
            if (element) {
                element.scrollIntoView({ behavior: "smooth" });
            }
        });
    }

    async render() {
        const currentRequest = ++this.#requestId;
        const { path, anchor } = this.#parseHash();
        const view = this.#routes[path] || this.#error404route;

        document.title = view.title;

        try {
            const response = await fetch(view.file);
            if (!response.ok) throw new Error(`HTTP ${response.status} on ${view.file}`);
            const html = await response.text();

            if (currentRequest !== this.#requestId) return;
            this.#app.innerHTML = html;

            if (anchor) this.#scrollToAnchor(anchor);
            else window.scrollTo({ top: 0, behavior: "instant" });

        } catch (err) {
            if (currentRequest !== this.#requestId) return;
            console.error("Fetching error during your request:", err);
            this.#app.innerHTML = "<h1>Fetching error during your request...</h1>";
        }
    }

    goTo(pathWithOptionalAnchor) {
        const clean = pathWithOptionalAnchor.replace(/^#/, "");
        const normalized = clean.startsWith("/") ? clean : `/${clean}`;
        location.hash = `#${normalized}`;
    }
}

new Router();