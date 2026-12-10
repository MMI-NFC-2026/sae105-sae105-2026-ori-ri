const liste = document.getElementById("concerts-list");

document.getElementById("next").addEventListener("click", () => {
  liste.scrollBy({ left: liste.clientWidth });
});

document.getElementById("prev").addEventListener("click", () => {
  liste.scrollBy({ left: -liste.clientWidth });
});
