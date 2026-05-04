import { IMAGE_BASE_URL } from "./config.js";

export function renderMovies(movies, container) {
    container.innerHTML = "";
    movies.slice(0, 10).forEach((movie) => {
        const imageUrl = movie.poster_path
            ? `${IMAGE_BASE_URL}${movie.poster_path}`
            : "";

        const movieCard = document.createElement("article");
        movieCard.classList.add("movie-card");

        movieCard.innerHTML = `
        <img src="${imageUrl}" alt="Poster för ${movie.title}">
        <h3> ${movie.title}</h3>
        <p> Release date: ${movie.release_date}</p>
        <p> Average score: ${movie.vote_average}</p>
        `;

        container.appendChild(movieCard);
    });
}




export function renderPersons(persons, container) {
    container.innerHTML = "";
    if (persons.length === 0) {
        container.innerHTML = "<p>Inga personer hittades, försök med ett annat namn.</p>";
        return;
    }

    persons.forEach(person => {
        const imageUrl = person.profile_path
            ? `${IMAGE_BASE_URL}${person.profile_path}`
            : "";

        const knownForList = person.known_for.map(item => {
            if (item.media_type === "movie") {
                return `<li> Movie: ${item.title}</li>`;
            } else if (item.media_type === "tv") {
                return `<li> TV: ${item.name}</li>`;
            }
        }).join("");

        const div = document.createElement("article");
        div.classList.add("person-card");

        div.innerHTML = `
        <img src="${imageUrl}" alt="Bild på ${person.name}">
        <h3>${person.name}</h3>
        <p>Popularitet: ${person.popularity}</p>
        <p>Känd för: ${person.known_for_department}</p>
        
        <h4> Mest känd för:</h4>
        <ul>
        ${knownForList} 
        </ul>
        `;

        container.appendChild(div);
    });
}




export function renderMovieSearchResults(movies, container) {
    container.innerHTML = "";

    if (movies.length === 0) {
        container.innerHTML = "<p> Inga filmer hittades. Testa sök på nått annat. </p>";
        return;
    }

    movies.forEach(movie => {
        const imageUrl = movie.poster_path
        ?`${IMAGE_BASE_URL}${movie.poster_path}`
        :"";

        const article = document.createElement("article");
        article.classList.add("movie-card");

        article.innerHTML = `
        <img src="${imageUrl}" alt="Poster för ${movie.title}">
        <h3> ${movie.title}</h3>
        <p> Release datum: ${movie.release_date || "saknas"}</p>
        <p> Medel poäng: ${movie.vote_average}</p>
        <p> ${movie.overview || "Ingen beskrivning finns"}</p>
        `;

        container.appendChild(article);
    });
}