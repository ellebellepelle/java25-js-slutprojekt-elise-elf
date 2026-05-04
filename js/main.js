import { fetchTopRatedMovies, fetchPopularMovies, fetchPersons, fetchMoviesTvs } from "./api.js";
import { renderMovies, renderPersons, renderMovieSearchResults } from "./ui.js";

const rankadeKnapp = document.querySelector("#rankadeKnapp");
const rankadeLista = document.querySelector("#rankadeLista");

rankadeKnapp.addEventListener("click", async () => {
    try {
        const movies = await fetchTopRatedMovies();
        renderMovies(movies, rankadeLista);
    } catch (error) {
        console.error(error);
        rankadeLista.innerHTML = "<p> Kunde inte hämta filmer. </p>";
    }
});



const populäraKnapp = document.querySelector("#populäraKnapp");
const populäraLista = document.querySelector("#populäraLista");

populäraKnapp.addEventListener("click", async () => {
    try {
        const movies = await fetchPopularMovies();
        renderMovies(movies, populäraLista);
    } catch (error) {
        console.error(error);
        populäraLista.innerHTML = "<p> Kunde inte hämta filmer. </p>";
    }
});





let currentPerson = [];

function sortPersons(persons, sortType) {
    const sortedPersons = [...persons];
    
    if (sortType === "name-asc") {
        sortedPersons.sort((a, b) => a.name.localeCompare(b.name));
    } else if (sortType === "name-desc") {
        sortedPersons.sort((a, b) => b.name.localeCompare(a.name));
    } else if (sortType === "popularity-asc") {
        sortedPersons.sort((a, b) => a.popularity - b.popularity);
    } else if (sortType === "popularity-desc") {
        sortedPersons.sort((a, b) => b.popularity - a.popularity);
    }

    return sortedPersons;
}





const personForm = document.querySelector("#personForm");
const personInput = document.querySelector("#personInput");
const personLista = document.querySelector("#personLista");

personForm.addEventListener("submit", async (event) => {
    event.preventDefault();

    const query = personInput.value.trim();

    if (query === "") {
        personLista.innerHTML = "<p> Du behöver skriva något i sökfältet. </p>";
        return;
    }

    try {
        const persons = await fetchPersons(query);
        currentPerson = persons;

        const sortedPersons = sortPersons(currentPerson, personSort.value);
        renderPersons(sortedPersons, personLista);

    } catch (error) {
        console.error(error);
        personLista.innerHTML = "<p>Något gick fel.</p>";
    }
});




const personSort = document.querySelector("#personSort");

personSort.addEventListener("change", () => {
    const sortedPersons = sortPersons(currentPerson, personSort.value);
    renderPersons(sortedPersons, personLista);
});




const movieForm = document.querySelector("#movieForm");
const movieInput = document.querySelector("#movieInput");
const movieSearchLista = document.querySelector("#movieSearchLista");
const movieSort = document.querySelector("#movieSort");

let currentMovies = [];

function sortMovies(movies, sortType) {
    const sortedMovies = [...movies];

    if (sortType === "title-asc") {
        sortedMovies.sort((a, b) => a.title.localeCompare(b.title));
    } else if (sortType === "title-desc") {
        sortedMovies.sort((a, b) => b.title.localeCompare(a.title));
    } else if (sortType === "score-asc") {
        sortedMovies.sort((a, b) => a.vote_average - b.vote_average);
    } else if (sortType === "score-desc") {
        sortedMovies.sort((a, b) => b.vote_average - a.vote_average);
    }

    return sortedMovies;
}

movieForm.addEventListener("submit", async (event) => {
    event.preventDefault();

    const query = movieInput.value.trim();

    if (query === "") {
        movieSearchLista.innerHTML = "<p>Du behöver skriva en titel.</p>";
        return;
    }

    try {
        const movies = await fetchMoviesTvs(query);

        currentMovies = movies;

        const sortedMovies = sortMovies(currentMovies, movieSort.value);

        renderMovieSearchResults(sortedMovies, movieSearchLista);

    } catch (error) {
        console.error(error);
        movieSearchLista.innerHTML = "<p>Något gick fel. Försök igen senare.</p>";
    }
});

movieSort.addEventListener("change", () => {
    const sortedMovies = sortMovies(currentMovies, movieSort.value);
    renderMovieSearchResults(sortedMovies, movieSearchLista);
});