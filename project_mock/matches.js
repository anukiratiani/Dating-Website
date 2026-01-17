let people = [];

document.addEventListener("DOMContentLoaded", () => {
  fetch("data.json")
    .then((res) => res.json())
    .then((data) => {
      people = data;
      renderSelectedProfiles();
    })
    .catch((err) => console.error("Fetch error:", err));
});

function renderSelectedProfiles() {
  const container = document.getElementById("matches_container");
  const emptyState = document.getElementById("empty_matches");

  container.innerHTML = "";

  // LocalStorage-დან შერჩეული პროფილების წამოღება
  const storedIds =
    JSON.parse(localStorage.getItem("selectedProfileIds"))?.map(Number) || [];

  console.log("storedIds:", storedIds);
  console.log(
    "people ids:",
    people.map((p) => p.id)
  );
  // შერჩეული პროფილების ფილტრაცია
  const filtered = people.filter((p) => storedIds.includes(Number(p.id)));
  console.log("filtered:", filtered);
  // თუ შერჩეული პროფილები არ არის, ვაჩვენებთ empty state-ს
  if (filtered.length === 0) {
    emptyState.style.display = "block";
    return;
  }

  emptyState.style.display = "none";
  // შერჩეული პროფილების ჩვენება
  filtered.forEach((person) => {
    const card = document.createElement("div");
    card.className = "profile_card";

    const img = document.createElement("img");
    img.src = person["ფოტო"];
    img.alt = person["მომხმარებლის სახელი"];
    img.className = "profile_image";

    const title = document.createElement("h3");
    title.textContent = person["მომხმარებლის სახელი"];

    const subtitle = document.createElement("p");
    subtitle.textContent = person["პროფესია"];

    card.append(img, title, subtitle);
    container.appendChild(card);
  });
}
