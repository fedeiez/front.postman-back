import { API_BASE_URL } from "./cconstants.js";
import { deleteArtist } from "./artistApi.js";
export let artistContainer = document.getElementById("artist-container");

export function renderArtist(artist, container, deleteFunction) {
  let artistrCard = document.createElement("div");
  artistrCard.classList.add("card");
  let artistImage = document.createElement("img");
  artistImage.src = `${API_BASE_URL}/${artist.image}`;

  artistrCard.innerHTML = `
      <h2>${artist.name}</h2>
      <p>${artist.description}</p>
      <button class="delete-button" data-id="${artist.id}">Delete</button>
    `;
  let deleteButton = artistrCard.querySelector(".delete-button");
  deleteButton.addEventListener("click", () => {
    deleteFunction(artist._id);
  });
  artistContainer.appendChild(artistrCard);
  artistrCard.appendChild(artistImage);
}
