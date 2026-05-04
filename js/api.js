import { ACCESS_TOKEN, POPULAR_URL, TOP_RATED_URL, SEARCH_PERSON_URL, SEARCH_MOVIE_URL } from "./config.js";




export async function fetchTopRatedMovies() {
    const response = await fetch(TOP_RATED_URL, {
        method: "GET",
        headers: {
            Authorization: `Bearer ${ACCESS_TOKEN}`,
            accept: "application/json"
        }
    });

    if (!response.ok) {
        throw new Error(`Något gick fel: ${response.status}`);
    }

    const data = await response.json();
    return data.results;
}




export async function fetchPopularMovies() {
    const response = await fetch(POPULAR_URL, {
        method: "GET",
        headers: {
            Authorization: `Bearer ${ACCESS_TOKEN}`,
            accept: "application/json"
        }
    });

    if (!response.ok) {
        throw new Error(`Något gick fel: ${response.status}`);
    }

    const data = await response.json();
    return data.results;
}




export async function fetchPersons(query) {
    const response = await fetch(
        `${SEARCH_PERSON_URL}?query=${encodeURIComponent(query)}&page=1`, 
        {
            method: "GET",
            headers: {
                Authorization: `Bearer ${ACCESS_TOKEN}`,
                accept: "application/json"
            }
        }
    );

    if (!response.ok) {
        throw new Error(`Något gick fel: ${response.status}`);
    }

    const data = await response.json();

    // kontrollerar att jag bara visar resultat från första sidan på tmdb.
    console.log(data.page);
    console.log(data.results);
    console.log(data);
    
    return data.results;
}




export async function fetchMoviesTvs(query) {
    const response = await fetch(
        `${SEARCH_MOVIE_URL}?language=sv-SE&query=${encodeURIComponent(query)}&page=1`,
        {
            method: "GET",
            headers: {
                Authorization: `Bearer ${ACCESS_TOKEN}`,
                accept: "application/json"
            }
        }
    );

    if (!response.ok) {
        throw new Error(`Något gick fel: ${response.status}`);
    }

    const data = await response.json();

    return data.results;
}