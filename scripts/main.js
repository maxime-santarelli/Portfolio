

function scroll() {
    let header = document.querySelector("header");
    let mainElement = document.querySelector("main");

    mainElement.addEventListener('scroll', () => {
        if (mainElement.scrollTop > 75) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
            if (currentNavLinks != null) currentNavLinks.forEach((link) => link.style.fontWeight = "300");
        }
    });
}





// MAIN
scroll();
