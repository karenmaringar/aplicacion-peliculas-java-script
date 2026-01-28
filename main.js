

const url = 'https://api.themoviedb.org/3/discover/movie'
const imageUrl = 'https://image.tmdb.org/t/p/original'
const token = 'eyJhbGciOiJIUzI1NiJ9.eyJhdWQiOiJmNmQyYWY3NGM4NDlmMmQxMjMwYTZmYTg2MzcwMzgyZiIsIm5iZiI6MTcwNDk4Nzg4NC4xOTI5OTk4LCJzdWIiOiI2NWEwMGNlY2YwNjQ3YzAxMmJhNDU3MDUiLCJzY29wZXMiOlsiYXBpX3JlYWQiXSwidmVyc2lvbiI6MX0.c8VeTnSBbCkhF-z1VeRMWcAbOXzQTvJCbl3-4cDziCk'
const containerMovies = document.getElementById("container-movies")

const options = {method: 'GET', headers: {accept: 'application/json'}};

let movies;


const headers = {
    "Authorization": `Bearer ${token}`
}

async function getAllMovies() { 
    const response = await fetch(url, {headers})

    if (!response.ok) {
        throw new Error("Error al consultar las peliculas")

    }
    const data = await response.json();
    return data.results;
}

function renderMovies(movies) {
    containerMovies.innerHTML = "";

    movies.forEach(element => {
        const cardMovie = document.createElement("div");
        cardMovie.innerHTML = `<div class="p-4 bg-white border border-gray-200 hover:-translate-y-1 transition
            duration-300 rounded-lg shadow shadow-black/10 max-w-80">
            <img class="rounded-md max-h-40 w-full object-cover" src="${imageUrl}${element.poster_path}" alt="officeImage">
            <p class="text-gray-900 text-xl font-semibold ml-2 mt-4">
                ${element.title}
            </p>
            <p class="text-zinc-400 text-sm/6 mt-2 ml-2 mb-2">
                ${element.overview}
            </p>
            <button type="button" class="bg-indigo-600 hover:bg-indigo-700 transition cursor-pointer mt-4 mb-3 ml-2 px-6 py-2 font-medium rounded-md text-white text-sm">
                Learn More
            </button>
        </div>`;

        containerMovies.appendChild(cardMovie)
    });
}
async function main() {
    movies = await getAllMovies();
    renderMovies(movies);
}
async function getMovieChanges(page = 4) {
    const response = await fetch(
        `https://api.themoviedb.org/3/movie/changes?page=${page}`,
        { headers }
    );

    if (!response.ok) {
        throw new Error("Error al consultar los cambios de películas");
    }

    const data = await response.json();
    return data.results;
}




main()





