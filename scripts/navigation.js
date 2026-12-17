class Navigation {

    static #bold = "500";
    static #notBold = document.querySelector("nav a").style.fontWeight;

    static #sections = document.querySelectorAll("section");
    static #hero = document.getElementById("home");

    static #options = {
        root: null, // for the viewport
        rootMargin: "-30% 0% 30% 0%",
        threshold: 0,
    }

    #currentNavLinks;


    // BUILDER
    Navigation() {
        this.#currentNavLinks = null;
    }


    // GETTERS


    // SETTERS


    // METHODS
    newSectionState(sectionId) {
        if (this.#currentNavLinks != null) this.#currentNavLinks.forEach(
                                            (link) => link.style.fontWeight = this.#notBold
                                        );

        this.#currentNavLinks = document.querySelectorAll(`.navigation a[href="#${sectionId}"]`);

        if (this.#currentNavLinks != null) this.#currentNavLinks.forEach(
                                            (link) => link.style.fontWeight = this.#bold
                                        );
    }

    removeSectionState() {
        if (this.#currentNavLinks != null) {
            this.#currentNavLinks.forEach(
                (link) => link.style.fontWeight = this.#notBold
            );
            this.#currentNavLinks = null;
        }
    }

}

/*

const observerCallBack = (entries) => {
    entries.forEach((entry) => {
        if (entry.isIntersecting) {
            if (entry === hero) {
                removeSectionState();
            } else {
                newSectionState(entry.target.id);
            }
        }
    });
}

const observer = new IntersectionObserver(observerCallBack, options);
sections.forEach((section) => observer.observe(section))

// ======================



// === Burger Menu ===
let isBurgerOpen = false;
const burger = document.querySelector(".burger");
const aside = document.querySelector("aside");
const burgerTop = document.querySelector(".burger-top");
const burgerBottom = document.querySelector(".burger-bottom");

burger.addEventListener("click", (event) => {
    if (isBurgerOpen) {
        burgerTop.style.transform = "rotate(0deg)";
        burgerBottom.style.transform = "rotate(0deg)";
        burger.style.gap = "15px";
        aside.style.transform = "translateX(-50vh)";
        isBurgerOpen = false;
    } else {
        burgerTop.style.transform = "rotate(-45deg)";
        burgerBottom.style.transform = "rotate(45deg)";
        burger.style.gap = "0px";
        aside.style.transform = "translateX(0vh)";
        isBurgerOpen = true;
    }
});
// ===================


let scrollController = null;

function initScroll() {
    if (scrollController) {
        scrollController.abort();
    }
    scrollController = new AbortController();

    const header = document.querySelector("header");
    const mainElement = document.querySelector("main");

    if (!header || !mainElement) return;

    mainElement.addEventListener(
        "scroll",
        () => {
            if (mainElement.scrollTop > 75) {
                header.classList.add("scrolled");
            } else {
                header.classList.remove("scrolled");
                if (typeof currentNavLinks !== "undefined" && currentNavLinks != null) {
                    currentNavLinks.forEach((link) => {
                        link.style.fontWeight = "300";
                    });
                }
            }
        },
        { signal: scrollController.signal }
    );
}


 */