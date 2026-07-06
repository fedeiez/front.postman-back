import { deleteArtist, getArtist, getArtists } from "./modules/artistApi.js";
import { renderArtist, artistContainer } from "./modules/artistUi.js";

async function createArtistCards() {
  artistContainer.innerHTML = "";
  let artists = await getArtists();
  // aggiorno il DOM con le card degli artisti
  artists.map((artist) => {
    renderArtist(artist, artistContainer, handleDeleteButtonClick);
  });
}

createArtistCards();

/*getArtist("86cbc00a-3850-4cfb-a410-6934aa19f40c").then((artist) => {
console.log(artist);
});   NON FUNZINA IN POSTMAN*/

// deleteArtist("86cbc00a-3850-4cfb-a410-6934aa19f40c");

console.log("ciao");

function handleDeleteButtonClick(id) {
  deleteArtist(id).then((data) => {
    createArtistCards();
    alert("not deleted artist with id: " + _id);
  });
}
