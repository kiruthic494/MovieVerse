let currentMovie = "";
let watchlist = JSON.parse(localStorage.getItem("watchlist")) || [];

function openModal(title, desc) {
  document.getElementById("modal").style.display = "block";
  document.getElementById("mTitle").innerText = title;
  document.getElementById("mDesc").innerText = desc;
  currentMovie = title;
}

function closeModal() {
  document.getElementById("modal").style.display = "none";
}

function addWatchlist() {
  if (!watchlist.includes(currentMovie)) {
    watchlist.push(currentMovie);
  }
  localStorage.setItem("watchlist", JSON.stringify(watchlist));
  alert("Added to watchlist");
}

function toggleFav(el, movie) {
  el.classList.toggle("active");

  if (watchlist.includes(movie)) {
    watchlist = watchlist.filter(m => m !== movie);
  } else {
    watchlist.push(movie);
  }

  localStorage.setItem("watchlist", JSON.stringify(watchlist));
}