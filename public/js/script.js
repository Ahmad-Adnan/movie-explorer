const form = document.getElementById("searchForm");
const loader = document.getElementById("loader");
const input = document.querySelector("input[name='movie']");

if (form) {

    form.addEventListener("submit", () => {

        loader.classList.remove("hidden");

        let history = JSON.parse(localStorage.getItem("movies")) || [];

        const movie = input.value.trim();

        if (movie) {

            history = history.filter(item => item !== movie);

            history.unshift(movie);

            history = history.slice(0, 5);

            localStorage.setItem("movies", JSON.stringify(history));

        }

    });

}

const historyContainer = document.getElementById("history");

if (historyContainer) {

    const history = JSON.parse(localStorage.getItem("movies")) || [];

    history.forEach(movie => {

        historyContainer.innerHTML += `
            <a href="/search?movie=${encodeURIComponent(movie)}" class="history-btn">
                🎬 ${movie}
            </a>
        `;

    });

}
const favoriteBtn = document.getElementById("favoriteBtn");

if (favoriteBtn) {

    const title = favoriteBtn.dataset.title;

    let favorites = JSON.parse(localStorage.getItem("favorites")) || [];

    if (favorites.includes(title)) {

        favoriteBtn.textContent = "❤️ Favorited";

    }

    favoriteBtn.addEventListener("click", () => {

        if (!favorites.includes(title)) {

            favorites.push(title);

            localStorage.setItem("favorites", JSON.stringify(favorites));

            favoriteBtn.textContent = "❤️ Favorited";

        } else {

            favorites = favorites.filter(movie => movie !== title);

            localStorage.setItem("favorites", JSON.stringify(favorites));

            favoriteBtn.textContent = "🤍 Add to Favorites";

        }

    });

}

const favoritesContainer = document.getElementById("favorites");

if (favoritesContainer) {

    const favorites = JSON.parse(localStorage.getItem("favorites")) || [];

    if (favorites.length === 0) {

        favoritesContainer.innerHTML = `
            <p>No favorite movies yet.</p>
        `;

    } else {

        favorites.forEach(movie => {

            favoritesContainer.innerHTML += `
                <a
                    href="/search?movie=${encodeURIComponent(movie)}"
                    class="favorite-card"
                >
                    ❤️ ${movie}
                </a>
            `;

        });

    }

}
const randomBtn = document.getElementById("randomMovie");

if (randomBtn) {

    const movies = [
        "Inception",
        "Interstellar",
        "Avatar",
        "Titanic",
        "The Dark Knight",
        "Joker",
        "Avengers Endgame",
        "The Matrix",
        "Gladiator",
        "The Shawshank Redemption",
        "Fight Club",
        "Forrest Gump",
        "The Godfather",
        "Oppenheimer",
        "Dune"
    ];

    randomBtn.addEventListener("click", () => {

        const randomMovie =
            movies[Math.floor(Math.random() * movies.length)];

        window.location.href =
            `/search?movie=${encodeURIComponent(randomMovie)}`;

    });

}
const themeBtn = document.getElementById("themeBtn");

// Load saved theme
const savedTheme = localStorage.getItem("theme");

if (savedTheme === "light") {
    document.body.classList.add("light");
    themeBtn.textContent = "☀️ Light Mode";
}

// Toggle theme
themeBtn.addEventListener("click", () => {

    document.body.classList.toggle("light");

    if (document.body.classList.contains("light")) {

        localStorage.setItem("theme", "light");

        themeBtn.textContent = "☀️ Light Mode";

    } else {

        localStorage.setItem("theme", "dark");

        themeBtn.textContent = "🌙 Dark Mode";

    }

});