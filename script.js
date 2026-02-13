

function createMovieCard(movie) {

    const divElementMovie = document.createElement("div");

    divElementMovie.innerHTML = `
                    <span class="movie-title">${movie}</span>
                    <button class="button-remove-movie">Remove</button>
                `
    divElementMovie.className = 'movie';

    const removeButton = divElementMovie.querySelector("button");
    removeButton.addEventListener(
        "click", 
        () => {
            divElementMovie.remove();
        }
    )


    return divElementMovie;

}


const formElement = document.querySelector("form");
const listElement = document.querySelector("#movieList");
const footerTextElement = document.querySelector("#footerText");

let year = new Date().getFullYear();
footerTextElement.textContent = `Copyright © ${year} Movie App`;

formElement.addEventListener("submit", (event) => {

    event.preventDefault( );
    const formData = new FormData(formElement);
    const movieElement = createMovieCard( formData.get("movieTitle") );

    listElement.appendChild(movieElement);
    formElement.querySelector("input").value="";

});