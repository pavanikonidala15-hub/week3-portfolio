/* =========================
   GITHUB API INTEGRATION
========================= */

const githubUsername = "pavanikonidala15-hub";

const reposContainer = document.getElementById("repos-container");

async function loadRepositories() {

    reposContainer.textContent = "Loading GitHub repositories...";

    try {

        const response = await fetch(
            `https://api.github.com/users/${githubUsername}/repos?sort=updated&per_page=100`
        );

        if (!response.ok) {
            throw new Error("GitHub API request failed");
        }

        const repositories = await response.json();

        reposContainer.innerHTML = "";

        if (repositories.length === 0) {

            reposContainer.textContent =
                "No public repositories found.";

            return;
        }

        // Display latest updated repositories first
        repositories.sort(
            (a, b) =>
                new Date(b.updated_at) -
                new Date(a.updated_at)
        );

        // Display maximum 6 repositories
        repositories.slice(0, 6).forEach(repo => {

            const card = document.createElement("div");

            card.className = "repo-card";

            const title = document.createElement("h3");
            title.textContent = repo.name;

            const description = document.createElement("p");
            description.textContent =
                repo.description || "No description available.";

            const language = document.createElement("p");
            language.textContent =
                "Language: " + (repo.language || "Not specified");

            const stars = document.createElement("p");
            stars.textContent =
                "⭐ Stars: " + repo.stargazers_count;

            const link = document.createElement("a");
            link.className = "repo-link";
            link.textContent = "View Repository →";
            link.href = repo.html_url;
            link.target = "_blank";
            link.rel = "noopener noreferrer";

            card.appendChild(title);
            card.appendChild(description);
            card.appendChild(language);
            card.appendChild(stars);
            card.appendChild(link);

            reposContainer.appendChild(card);

        });

    } catch (error) {

        console.error("GitHub Error:", error);

        reposContainer.textContent =
            "Unable to load repositories. Please try again later.";

        reposContainer.className = "error-message";

    }
}

// Load repositories
loadRepositories();


/* =========================
   DARK MODE / LIGHT MODE
========================= */

const themeButton = document.getElementById("theme-toggle");

const savedTheme = localStorage.getItem("portfolio-theme");

// Apply saved theme
if (savedTheme === "light") {
    document.body.classList.add("light");
} else {
    document.body.classList.remove("light");
}

// Update button label
function updateThemeButton() {

    if (document.body.classList.contains("light")) {

        themeButton.textContent = "🌙 Dark Mode";

    } else {

        themeButton.textContent = "☀️ Light Mode";

    }

}

// Initial button text
updateThemeButton();

// Change theme when button is clicked
themeButton.addEventListener("click", function () {

    document.body.classList.toggle("light");

    const currentTheme =
        document.body.classList.contains("light")
            ? "light"
            : "dark";

    // Save selected theme
    localStorage.setItem("portfolio-theme", currentTheme);

    updateThemeButton();

});