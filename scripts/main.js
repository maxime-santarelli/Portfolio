
class Main {
    #app = document.getElementById("app");
    #scrollTarget = null;
    #header = null;
    #scrollFrame = null;
    #observer = new MutationObserver(() => this.#bindScrollTarget());

    constructor() {
        this.#observer.observe(this.#app, { childList: true });
        this.#app.addEventListener("click", this.#handleNavigationClick);
        document.addEventListener("keydown", this.#handleNavigationKeydown);
        this.#bindScrollTarget();
    }

    #bindScrollTarget() {
        if (this.#scrollTarget) {
            this.#scrollTarget.removeEventListener("scroll", this.#scheduleScrollUpdate);
        }

        this.#scrollTarget = this.#app.querySelector("main") || window;
        this.#header = this.#app.querySelector("header");
        this.#scrollTarget.addEventListener("scroll", this.#scheduleScrollUpdate, { passive: true });
        this.#updateScrollState();
    }

    #scheduleScrollUpdate = () => {
        if (this.#scrollFrame !== null) return;

        this.#scrollFrame = requestAnimationFrame(() => {
            this.#scrollFrame = null;
            this.#updateScrollState();
        });
    };

    #updateScrollState = () => {
        const scrollTop = this.#scrollTarget === window
            ? window.scrollY
            : this.#scrollTarget.scrollTop;

        const isScrolled = this.#app.classList.contains("scrolled");
        const shouldScroll = isScrolled ? scrollTop > 30 : scrollTop > 80;

        if (shouldScroll === isScrolled) return;

        this.#app.classList.toggle("scrolled", shouldScroll);
        this.#header?.classList.toggle("scrolled", shouldScroll);
    };

    #handleNavigationClick = (event) => {
        const burger = event.target.closest?.(".burger");

        if (burger && this.#app.contains(burger)) {
            const isExpanded = burger.getAttribute("aria-expanded") === "true";
            burger.setAttribute("aria-expanded", String(!isExpanded));
            this.#header?.querySelector(".navigation")?.classList.toggle("open", !isExpanded);
            return;
        }

        if (event.target.closest?.(".navigation a")) {
            this.#closeNavigation();
        }
    };

    #handleNavigationKeydown = (event) => {
        if (event.key === "Escape") this.#closeNavigation();
    };

    #closeNavigation() {
        this.#header?.querySelector(".navigation")?.classList.remove("open");
        this.#header?.querySelector(".burger")?.setAttribute("aria-expanded", "false");
    }
}

new Main();