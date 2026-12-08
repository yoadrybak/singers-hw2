function calculateAge(birthYear) {
    const currentYear = new Date().getFullYear();
    return currentYear - birthYear;
}

function createSingerCard(singer, container) {
    const article = document.createElement("article");

    const title = document.createElement("h2");
    title.textContent = singer.name;

    const meta = document.createElement("p");
    meta.className = "singer-meta";
    const genderText = singer.gentar === "female" ? "זמרת" : "זמר";
    const age = calculateAge(singer.year);
    meta.textContent = `${genderText} | שנת לידה: ${singer.year} | גיל: ${age}`;

    const description = document.createElement("p");
    description.className = "singer-desc";
    description.textContent = singer.descripsion.trim();

    const image = document.createElement("img");
    image.src = singer.pic;
    image.alt = singer.name;
    image.width = 200;
    image.height = 200;

    article.appendChild(title);
    article.appendChild(meta);
    article.appendChild(description);
    article.appendChild(image);

    container.appendChild(article);
}

function displaySingers(singersList, labelText = "כל הזמרים והזמרות") {
    const section = document.getElementById("singers-section");
    const summary = document.getElementById("results-summary");

    section.innerHTML = "";

    if (summary) {
        summary.textContent = `${labelText} (${singersList.length})`;
    }

    for (let i = 0; i < singersList.length; i++) {
        createSingerCard(singersList[i], section);
    }
}

function setActiveButton(activeButtonId) {
    const buttons = document.querySelectorAll(".filter-buttons button");
    buttons.forEach((btn) => btn.classList.remove("active"));

    const activeBtn = document.getElementById(activeButtonId);
    if (activeBtn) {
        activeBtn.classList.add("active");
    }
}



function showAllSingers() {
    setActiveButton("btn-all");
    displaySingers(singers, "כל הזמרים והזמרות");
}

function showFemaleSingers() {
    setActiveButton("btn-female");
    const filtered = singers.filter((singer) => singer.gentar === "female");
    displaySingers(filtered, "זמרות");
}

function showMaleSingers() {
    setActiveButton("btn-male");
    const filtered = singers.filter((singer) => singer.gentar === "male");
    displaySingers(filtered, "זמרים");
}

function showUnder30() {
    setActiveButton("btn-under-30");
    const filtered = singers.filter((singer) => calculateAge(singer.year) < 30);
    displaySingers(filtered, "מתחת לגיל 30");
}

function showFemaleOver30() {
    setActiveButton("btn-female-over-30");
    const filtered = singers.filter(
        (singer) => singer.gentar === "female" && calculateAge(singer.year) > 30
    );
    displaySingers(filtered, "זמרות מעל גיל 30");
}

function showFemaleOver28() {
    setActiveButton("btn-female-over-28");
    const filtered = singers.filter(
        (singer) => singer.gentar === "female" && calculateAge(singer.year) > 28
    );
    displaySingers(filtered, "זמרות מעל גיל 28");
}

document.addEventListener("DOMContentLoaded", () => {
    document.getElementById("btn-all").addEventListener("click", showAllSingers);
    document.getElementById("btn-female").addEventListener("click", showFemaleSingers);
    document.getElementById("btn-male").addEventListener("click", showMaleSingers);
    document.getElementById("btn-under-30").addEventListener("click", showUnder30);
    document.getElementById("btn-female-over-30").addEventListener("click", showFemaleOver30);
    document.getElementById("btn-female-over-28").addEventListener("click", showFemaleOver28);

    showAllSingers();
});