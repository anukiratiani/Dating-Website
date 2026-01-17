let people = []; // ცარიელი მასივი სადაც შენახული იქნება მომხმარებლების მონაცემები

fetch("data.json") // წამოვიღოთ მონაცემები JSON ფაილიდან
  .then((response) => response.json())
  .then((data) => {
    people = data;
    renderProfiles(people);
  });

function renderProfiles(list) { // პროფილების შექმნის ფუნქცია
  const profilesContainer = document.getElementById("profiles_container");
  profilesContainer.innerHTML = "";

  const emptyState = document.querySelector(".empty_state");
  emptyState.style.display = "none";

  list.forEach((person) => {
    const profileCard = document.createElement("div");
    profileCard.className = "profile_card";

    const title = document.createElement("h3");
    title.textContent = person["მომხმარებლის სახელი"];

    const img = document.createElement("img");
    img.src = person["ფოტო"];
    img.alt = person["მომხმარებლის სახელი"];
    img.className = "profile_image";

    const subtitle = document.createElement("p");
    subtitle.className = "profile_subtitle";
    subtitle.textContent = person["პროფესია"];

    const gender = document.createElement("p");
    gender.className = "profile_gender";
    gender.textContent = person["სქესი"];

    const age = document.createElement("p");
    age.className = "profile_age";
    age.textContent = "ასაკი: " + person["ასაკი"];

    const hobby = document.createElement("p");
    hobby.className = "profile_hobby";
    hobby.textContent = "ჰობი: " + person["ჰობი"];

    const city = document.createElement("p");
    city.className = "profile_city";
    city.textContent = "ქალაქი: " + person["ქალაქი"];

    profileCard.append(img, title, subtitle, gender, age, hobby, city);
    profilesContainer.appendChild(profileCard);

    profileCard.addEventListener("click", () => {
      let storedIds =
        JSON.parse(localStorage.getItem("selectedProfileIds")) || [];

      if (!storedIds.includes(person["id"])) {
        storedIds.push(person["id"]);
        localStorage.setItem("selectedProfileIds", JSON.stringify(storedIds));
        showNotification(
          person["მომხმარებლის სახელი"] + " დაემატა მოწონებულებში!"
        );
      } else {
        showNotification(
          person["მომხმარებლის სახელი"] + " უკვე დამატებულია!"
        );
      }
    });
  });
}

// ფილტრები
const filterGender = document.getElementById("filter_gender");
const filterCity = document.getElementById("filter_city");
const filterUsername = document.getElementById("filter_username");
const filterHobby = document.getElementById("filter_hobby");

function applyFilters() {
  let filtered = people;

  if (filterGender.value) {
    filtered = filtered.filter(
      (person) => person["სქესი"] === filterGender.value
    );
  }

  if (filterCity.value) {
    filtered = filtered.filter(
      (person) =>
        person["ქალაქი"].toLowerCase() ===
        (function () {
          switch (filterCity.value) {
            case "tbilisi":
              return "თბილისი";
            case "kutaisi":
              return "ქუთაისი";
            case "batumi":
              return "ბათუმი";
            case "zugdidi":
              return "ზუგდიდი";
            case "gori":
              return "გორი";
            case "rustavi":
              return "რუსთავი";
            case "poti":
              return "ფოთი";
            case "akhaltsikhe":
              return "ახალციხე";
            case "other":
              return "სხვა";
            default:
              return "";
          }
        })().toLowerCase()
    );
  }


  if (filterUsername.value) {
    filtered = filtered.filter((person) =>
      person["მომხმარებლის სახელი"]
        .toLowerCase()
        .includes(filterUsername.value.toLowerCase())
    );
  }

  if (filterHobby.value) {
    filtered = filtered.filter((person) =>
      person["ჰობი"].toLowerCase().includes(filterHobby.value.toLowerCase())
    );
  }

  renderProfiles(filtered);

  const emptyState = document.querySelector(".empty_state");
  emptyState.style.display = filtered.length === 0 ? "block" : "none";
}


filterGender.addEventListener("change", applyFilters);
filterCity.addEventListener("change", applyFilters);
filterUsername.addEventListener("input", applyFilters);
filterHobby.addEventListener("input", applyFilters);
