/*
let expSection = document.querySelector(".experiences-section-container");

function createContainer(className) {
    let container = document.createElement("div");
    if (className) {
        container.classList.add(className);
    }
    return container;
}

function createIcon(iconPath) {
    let iconElement = document.createElement("img");
    if (iconPath) {
        iconElement.src = iconPath;
    }
    iconElement.alt = "Exp. icon";
    return iconElement;
}

function createTitle(title) {
    let titleElement = document.createElement("p");
    let titleText = document.createTextNode(title);
    titleElement.appendChild(titleText);
    return titleElement;
}

function createDuration(beginning, ending) {
    let durationElement = document.createElement("p");
    let durationText = document.createTextNode(beginning + " - " + ending);
    durationElement.appendChild(durationText);
    return durationElement;
}

function createLocation(location) {
    let locationElement = document.createElement("p");
    let locationText = document.createTextNode(location);
    locationElement.appendChild(locationText);
    return locationElement;
}

function createDescription(description) {
    let descriptionElement = document.createElement("p");
    let descriptionText = document.createTextNode(description);
    descriptionElement.appendChild(descriptionText);
    return descriptionElement;
}

function buildCard(exp) {
    let experienceContainer = createContainer("experience-container");
    let icon = createIcon(exp["iconPath"]);
    let infoContainer = createContainer("info-container");
    let title = createTitle(exp["title"]);
    let duration = createDuration(exp["beginning"], exp["ending"]);
    let location = createLocation(exp["location"]);
    let descriptionContainer = createContainer("description-container");
    let description = createDescription(exp["description"]);

    let assignmentsElement = document.createElement("button");
    let assignmentsText = document.createTextNode("Assignments");
    assignmentsElement.appendChild(assignmentsText);

    infoContainer.appendChild(title);
    infoContainer.appendChild(location);
    infoContainer.appendChild(duration);
    //infoContainer.appendChild(assignmentsElement);

    descriptionContainer.appendChild(description);

    experienceContainer.appendChild(icon);
    experienceContainer.appendChild(infoContainer);
    experienceContainer.appendChild(descriptionContainer);

    expSection.appendChild(experienceContainer);
}

function buildExperienceCards() {
    for (let i=0 ; i<experiences.length ; i++) {
        buildCard(experiences[i]);
    }
}

buildExperienceCards();
*/
