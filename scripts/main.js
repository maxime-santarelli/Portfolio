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

function initPage() {
    if (typeof initNavigation === "function") initNavigation();
    if (typeof initExperiences === "function") initExperiences();
    if (typeof initProjects === "function") initProjects();
    initScroll();
}