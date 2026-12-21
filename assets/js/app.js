const profiles = [
  {
    id: "arta",
    name: "Arta, 23",
    age: 23,
    city: "Prishtinë",
    distance: 2,
    location: "⌖ Prishtinë · 2 km",
    bio: "Good coffee, long walks and conversations that go somewhere.",
    tags: ["☕ Coffee", "♫ Music", "✈ Travel"],
    photo: "photo-one"
  },
  {
    id: "luan",
    name: "Luan, 25",
    age: 25,
    city: "Prishtinë",
    distance: 4,
    location: "⌖ Prishtinë · 4 km",
    bio: "Into photography, spontaneous road trips and finding the best food spots.",
    tags: ["📷 Photography", "🚗 Road trips", "🍜 Food"],
    photo: "photo-two"
  },
  {
    id: "elira",
    name: "Elira, 22",
    age: 22,
    city: "Fushë Kosovë",
    distance: 6,
    location: "⌖ Fushë Kosovë · 6 km",
    bio: "Books, art galleries and playlists for every possible mood.",
    tags: ["📚 Books", "🎨 Art", "♫ Indie"],
    photo: "photo-three"
  },
  {
    id: "dren",
    name: "Dren, 26",
    age: 26,
    city: "Prishtinë",
    distance: 3,
    location: "⌖ Prishtinë · 3 km",
    bio: "Gym, good music and meaningful conversations. Here to meet someone real.",
    tags: ["🏋 Fitness", "♫ Music", "☕ Coffee"],
    photo: "photo-four"
  }
];

const translations = {
  tr: {
    discoverEyebrow:"YENİ İNSANLAR, YENİ HİKÂYELER",discoverTitle:"Keşfet",profilesNearby:"Yakınındaki profiller",actionHint:"Karar vermek için profili incele",
    yourConnections:"BAĞLANTILARIN",likesTitle:"Beğeniler",likesEmptyTitle:"Henüz beğeni yok",likesEmptyText:"Beğendiğin profiller burada görünecek.",
    yourConversations:"SOHBETLERİN",messagesTitle:"Mesajlar",messagesEmptyTitle:"Henüz sohbet yok",messagesEmptyText:"Eşleştiğinde sohbetlerin burada görünecek.",
    yourSpace:"SENİN ALANIN",profileTitle:"Profilim",yourProfile:"Profilin",profileSetupText:"DART deneyimine başlamak için profilini oluştur.",createProfile:"Profil oluştur",
    locationSetting:"Konum ve mesafe",preferencesSetting:"Keşfetme tercihleri",privacySetting:"Gizlilik ve güvenlik",
    discoverButton:"Keşfetmeye başla",navDiscover:"Keşfet",navLikes:"Beğeniler",navMessages:"Mesajlar",navProfile:"Profil",
    liked:"Beğenildi ♥",passed:"Profil geçildi",superliked:"Süper beğeni gönderildi ★",empty:"Bu filtrelerle başka profil bulunamadı.",
    filterTitle:"Keşfetme filtreleri",age:"Yaş aralığı",minAge:"En küçük yaş",maxAge:"En büyük yaş",city:"Şehir",allCities:"Tüm şehirler",
    distance:"Maksimum mesafe",apply:"Filtreleri uygula",reset:"Sıfırla",close:"Kapat",details:"Profil detayları",
    noLikes:"Henüz kimseyi beğenmedin.",noProfiles:"Şimdilik gösterilecek profil kalmadı.",profileSaved:"Beğenilerin kaydedildi."
  },
  sq: {
    discoverEyebrow:"NJERËZ TË RINJ, HISTORI TË REJA",discoverTitle:"Zbulo",profilesNearby:"Profile pranë teje",actionHint:"Shiko profilin para se të vendosësh",
    yourConnections:"LIDHJET E TUA",likesTitle:"Pëlqimet",likesEmptyTitle:"Ende nuk ka pëlqime",likesEmptyText:"Profilet që pëlqen do të shfaqen këtu.",
    yourConversations:"Bisedat e tua",messagesTitle:"Mesazhet",messagesEmptyTitle:"Ende nuk ka biseda",messagesEmptyText:"Bisedat do të shfaqen këtu kur të përputheni.",
    yourSpace:"HAPËSIRA JOTE",profileTitle:"Profili im",yourProfile:"Profili yt",profileSetupText:"Krijo profilin për të filluar përvojën DART.",createProfile:"Krijo profilin",
    locationSetting:"Vendndodhja dhe distanca",preferencesSetting:"Preferencat e zbulimit",privacySetting:"Privatësia dhe siguria",
    discoverButton:"Fillo të zbulosh",navDiscover:"Zbulo",navLikes:"Pëlqimet",navMessages:"Mesazhet",navProfile:"Profili",
    liked:"U pëlqye ♥",passed:"Profili u kalua",superliked:"Super pëlqim u dërgua ★",empty:"Nuk u gjetën profile me këto filtra.",
    filterTitle:"Filtrat",age:"Mosha",minAge:"Mosha minimale",maxAge:"Mosha maksimale",city:"Qyteti",allCities:"Të gjitha qytetet",
    distance:"Distanca maksimale",apply:"Apliko filtrat",reset:"Rivendos",close:"Mbyll",details:"Detajet e profilit",
    noLikes:"Nuk ke pëlqyer ende askënd.",noProfiles:"Nuk ka profile të tjera për momentin.",profileSaved:"Pëlqimet u ruajtën."
  },
  en: {
    discoverEyebrow:"NEW PEOPLE, NEW STORIES",discoverTitle:"Discover",profilesNearby:"Profiles near you",actionHint:"Take a look before you decide",
    yourConnections:"YOUR CONNECTIONS",likesTitle:"Likes",likesEmptyTitle:"No likes yet",likesEmptyText:"Profiles you like will appear here.",
    yourConversations:"YOUR CONVERSATIONS",messagesTitle:"Messages",messagesEmptyTitle:"No conversations yet",messagesEmptyText:"Your chats will appear here when you match.",
    yourSpace:"YOUR SPACE",profileTitle:"My profile",yourProfile:"Your profile",profileSetupText:"Create your profile to start your DART experience.",createProfile:"Create profile",
    locationSetting:"Location and distance",preferencesSetting:"Discovery preferences",privacySetting:"Privacy and safety",
    discoverButton:"Start discovering",navDiscover:"Discover",navLikes:"Likes",navMessages:"Messages",navProfile:"Profile",
    liked:"Liked ♥",passed:"Profile passed",superliked:"Super like sent ★",empty:"No profiles match these filters.",
    filterTitle:"Discovery filters",age:"Age range",minAge:"Minimum age",maxAge:"Maximum age",city:"City",allCities:"All cities",
    distance:"Maximum distance",apply:"Apply filters",reset:"Reset",close:"Close",details:"Profile details",
    noLikes:"You haven't liked anyone yet.",noProfiles:"No more profiles to show.",profileSaved:"Your likes have been saved."
  },
  sr: {
    discoverEyebrow:"NOVI LJUDI, NOVE PRIČE",discoverTitle:"Otkrij",profilesNearby:"Profili u tvojoj blizini",actionHint:"Pogledaj profil pre odluke",
    yourConnections:"TVOJE VEZE",likesTitle:"Sviđanja",likesEmptyTitle:"Još nema sviđanja",likesEmptyText:"Profili koji ti se sviđaju pojaviće se ovde.",
    yourConversations:"TVOJI RAZGOVORI",messagesTitle:"Poruke",messagesEmptyTitle:"Još nema razgovora",messagesEmptyText:"Razgovori će se pojaviti ovde kada se poklopite.",
    yourSpace:"TVOJ PROSTOR",profileTitle:"Moj profil",yourProfile:"Tvoj profil",profileSetupText:"Kreiraj profil da započneš DART iskustvo.",createProfile:"Kreiraj profil",
    locationSetting:"Lokacija i udaljenost",preferencesSetting:"Podešavanja otkrivanja",privacySetting:"Privatnost i bezbednost",
    discoverButton:"Počni otkrivanje",navDiscover:"Otkrij",navLikes:"Sviđanja",navMessages:"Poruke",navProfile:"Profil",
    liked:"Sviđa ti se ♥",passed:"Profil preskočen",superliked:"Poslat super lajk ★",empty:"Nema profila za ove filtere.",
    filterTitle:"Filteri",age:"Starosni raspon",minAge:"Minimalna starost",maxAge:"Maksimalna starost",city:"Grad",allCities:"Svi gradovi",
    distance:"Maksimalna udaljenost",apply:"Primeni filtere",reset:"Poništi",close:"Zatvori",details:"Detalji profila",
    noLikes:"Još ti se niko ne sviđa.",noProfiles:"Trenutno nema više profila.",profileSaved:"Sviđanja su sačuvana."
  }
};

const $ = id => document.getElementById(id);

let currentLanguage = "tr";
let currentProfile = 0;
let seenProfiles = new Set();
let filters = { minAge: 18, maxAge: 35, city: "all", distance: 50 };

function readStorage(key, fallback) {
  try {
    const value = JSON.parse(localStorage.getItem(key));
    return value ?? fallback;
  } catch {
    return fallback;
  }
}

let likedProfiles = readStorage("dart_likes_v013", []);
let superLikedProfiles = readStorage("dart_superlikes_v013", []);

function saveData() {
  localStorage.setItem("dart_likes_v013", JSON.stringify(likedProfiles));
  localStorage.setItem("dart_superlikes_v013", JSON.stringify(superLikedProfiles));
}

function t(key) {
  return translations[currentLanguage][key] || translations.en[key] || key;
}

function showToast(message) {
  const toast = $("toast");
  toast.textContent = message;
  toast.classList.add("show");
  clearTimeout(showToast.timer);
  showToast.timer = setTimeout(() => toast.classList.remove("show"), 1900);
}

function translatePage(language) {
  currentLanguage = translations[language] ? language : "tr";
  document.documentElement.lang = currentLanguage;

  document.querySelectorAll("[data-i18n]").forEach(element => {
    const key = element.dataset.i18n;
    if (translations[currentLanguage][key]) {
      element.textContent = translations[currentLanguage][key];
    }
  });

  renderProfile();
  renderLikes();
}

function getAvailableProfiles() {
  return profiles.filter(profile => {
    const ageOK = profile.age >= filters.minAge && profile.age <= filters.maxAge;
    const cityOK = filters.city === "all" || profile.city === filters.city;
    const distanceOK = profile.distance <= filters.distance;
    const unseen = !seenProfiles.has(profile.id);
    return ageOK && cityOK && distanceOK && unseen;
  });
}

function renderProfile() {
  const available = getAvailableProfiles();
  const profile = available[0];

  const buttons = ["passButton", "likeButton", "superButton"];
  buttons.forEach(id => {
    $(id).disabled = !profile;
  });

  if (!profile) {
    $("profileName").textContent = "DART";
    $("profileLocation").textContent = "";
    $("profileBio").textContent = t("noProfiles");
    $("profileTags").replaceChildren();
    $("profilePhoto").className = "profile-photo";
    $("profilePhoto").style.backgroundImage = "linear-gradient(145deg,#21172d,#100d15)";
    $("infoButton").disabled = true;
    return;
  }

  currentProfile = profiles.findIndex(item => item.id === profile.id);
  $("infoButton").disabled = false;
  $("profileName").textContent = profile.name;
  $("profileLocation").textContent = profile.location;
  $("profileBio").textContent = profile.bio;
  $("profilePhoto").style.backgroundImage = "";
  $("profilePhoto").className = `profile-photo ${profile.photo}`;

  const tags = document.createDocumentFragment();
  profile.tags.forEach(tag => {
    const span = document.createElement("span");
    span.textContent = tag;
    tags.appendChild(span);
  });
  $("profileTags").replaceChildren(tags);
}

function handleAction(action) {
  const profile = getAvailableProfiles()[0];
  if (!profile) {
    showToast(t("noProfiles"));
    return;
  }

  seenProfiles.add(profile.id);

  if (action === "like" || action === "super") {
    const collection = action === "super" ? superLikedProfiles : likedProfiles;
    if (!collection.some(item => item.id === profile.id)) {
      collection.unshift(profile);
    }
    saveData();
    showToast(action === "super" ? t("superliked") : t("liked"));
    renderLikes();
  } else {
    showToast(t("passed"));
  }

  renderProfile();
}

function switchView(viewName) {
  document.querySelectorAll(".view").forEach(view => view.classList.remove("active"));
  const target = $(`${viewName}View`);
  if (target) target.classList.add("active");

  document.querySelectorAll(".nav-item").forEach(button => {
    button.classList.toggle("active", button.dataset.view === viewName);
  });

  if (viewName === "likes") renderLikes();
  window.scrollTo({ top: 0, behavior: "smooth" });
}

function renderLikes() {
  const container = $("likesView").querySelector(".empty-state");
  if (!container) return;

  container.className = "likes-list";
  container.replaceChildren();

  if (!likedProfiles.length && !superLikedProfiles.length) {
    container.className = "empty-state";
    const icon = document.createElement("div");
    icon.className = "empty-icon";
    icon.textContent = "♥";

    const heading = document.createElement("h2");
    heading.textContent = t("likesEmptyTitle");

    const paragraph = document.createElement("p");
    paragraph.textContent = t("noLikes");

    const button = document.createElement("button");
    button.className = "primary-button";
    button.textContent = t("discoverButton");
    button.addEventListener("click", () => switchView("discover"));

    container.append(icon, heading, paragraph, button);
    return;
  }

  const allLikes = [
    ...superLikedProfiles.map(profile => ({ ...profile, super: true })),
    ...likedProfiles.map(profile => ({ ...profile, super: false }))
  ];

  allLikes.forEach(profile => {
    const card = document.createElement("article");
    card.className = "liked-profile";

    const photo = document.createElement("div");
    photo.className = `liked-profile-photo ${profile.photo}`;

    const info = document.createElement("div");
    info.className = "liked-profile-info";

    const name = document.createElement("strong");
    name.textContent = profile.name;

    const location = document.createElement("span");
    location.textContent = profile.location;

    const type = document.createElement("small");
    type.textContent = profile.super ? "★ Super Like" : "♥ Like";

    info.append(name, location, type);
    card.append(photo, info);
    container.appendChild(card);
  });
}

function createModal() {
  const modal = document.createElement("div");
  modal.id = "dartModal";
  modal.className = "dart-modal";
  modal.setAttribute("aria-hidden", "true");
  document.body.appendChild(modal);

  modal.addEventListener("click", event => {
    if (event.target === modal || event.target.closest("[data-close-modal]")) {
      closeModal();
    }
  });

  document.addEventListener("keydown", event => {
    if (event.key === "Escape") closeModal();
  });
}

function openModal(content) {
  const modal = $("dartModal");
  modal.innerHTML = "";
  modal.appendChild(content);
  modal.classList.add("open");
  modal.setAttribute("aria-hidden", "false");
  document.body.classList.add("modal-open");
}

function closeModal() {
  const modal = $("dartModal");
  if (!modal) return;
  modal.classList.remove("open");
  modal.setAttribute("aria-hidden", "true");
  document.body.classList.remove("modal-open");
}

function openFilters() {
  const panel = document.createElement("section");
  panel.className = "modal-panel";

  panel.innerHTML = `
    <div class="modal-heading">
      <h2>${t("filterTitle")}</h2>
      <button type="button" class="modal-close" data-close-modal aria-label="${t("close")}">×</button>
    </div>
    <label>${t("age")}</label>
    <div class="filter-age-row">
      <div><small>${t("minAge")}</small><input id="filterMinAge" type="number" min="18" max="99" value="${filters.minAge}"></div>
      <div><small>${t("maxAge")}</small><input id="filterMaxAge" type="number" min="18" max="99" value="${filters.maxAge}"></div>
    </div>
    <label for="filterCity">${t("city")}</label>
    <select id="filterCity">
      <option value="all">${t("allCities")}</option>
      <option value="Prishtinë">Prishtinë</option>
      <option value="Fushë Kosovë">Fushë Kosovë</option>
    </select>
    <label for="filterDistance">${t("distance")}: <strong id="distanceValue">${filters.distance} km</strong></label>
    <input id="filterDistance" type="range" min="1" max="100" value="${filters.distance}">
    <div class="modal-actions">
      <button type="button" class="secondary-button" id="resetFilters">${t("reset")}</button>
      <button type="button" class="primary-button" id="applyFilters">${t("apply")}</button>
    </div>
  `;

  openModal(panel);
  $("filterCity").value = filters.city;

  $("filterDistance").addEventListener("input", event => {
    $("distanceValue").textContent = `${event.target.value} km`;
  });

  $("resetFilters").addEventListener("click", () => {
    $("filterMinAge").value = 18;
    $("filterMaxAge").value = 35;
    $("filterCity").value = "all";
    $("filterDistance").value = 50;
    $("distanceValue").textContent = "50 km";
  });

  $("applyFilters").addEventListener("click", () => {
    const min = Number($("filterMinAge").value);
    const max = Number($("filterMaxAge").value);

    if (min < 18 || max > 99 || min > max) {
      showToast("18–99: geçerli bir yaş aralığı gir.");
      return;
    }

    filters = {
      minAge: min,
      maxAge: max,
      city: $("filterCity").value,
      distance: Number($("filterDistance").value)
    };

    seenProfiles.clear();
    closeModal();
    renderProfile();
    showToast(t("filterTitle") + " ✓");
  });
}

function openProfileDetails() {
  const profile = getAvailableProfiles()[0];
  if (!profile) return;

  const panel = document.createElement("section");
  panel.className = "modal-panel detail-panel";

  const heading = document.createElement("div");
  heading.className = "modal-heading";

  const title = document.createElement("h2");
  title.textContent = t("details");

  const close = document.createElement("button");
  close.className = "modal-close";
  close.dataset.closeModal = "";
  close.textContent = "×";

  heading.append(title, close);

  const name = document.createElement("h3");
  name.textContent = profile.name;

  const location = document.createElement("p");
  location.textContent = profile.location;

  const bio = document.createElement("p");
  bio.textContent = profile.bio;

  const tags = document.createElement("div");
  tags.className = "profile-tags";
  profile.tags.forEach(tag => {
    const span = document.createElement("span");
    span.textContent = tag;
    tags.appendChild(span);
  });

  panel.append(heading, name, location, bio, tags);
  openModal(panel);
}

function setupSwipe() {
  const card = $("profileCard");
  let startX = 0;
  let startY = 0;

  card.addEventListener("touchstart", event => {
    if (event.touches.length !== 1) return;
    startX = event.touches[0].clientX;
    startY = event.touches[0].clientY;
  }, { passive: true });

  card.addEventListener("touchend", event => {
    if (!startX) return;

    const dx = event.changedTouches[0].clientX - startX;
    const dy = event.changedTouches[0].clientY - startY;

    if (Math.abs(dx) > 75 && Math.abs(dx) > Math.abs(dy) * 1.3) {
      handleAction(dx > 0 ? "like" : "pass");
    }

    startX = 0;
    startY = 0;
  }, { passive: true });
}

document.querySelectorAll("[data-view]").forEach(button => {
  button.addEventListener("click", () => switchView(button.dataset.view));
});

document.querySelectorAll("[data-go]").forEach(button => {
  button.addEventListener("click", () => switchView(button.dataset.go));
});

$("passButton").addEventListener("click", () => handleAction("pass"));
$("likeButton").addEventListener("click", () => handleAction("like"));
$("superButton").addEventListener("click", () => handleAction("super"));
$("infoButton").addEventListener("click", openProfileDetails);
$("filterButton").addEventListener("click", openFilters);
$("editProfileButton").addEventListener("click", () => showToast("Profil oluşturma sonraki sürümde."));
$("languageSelect").addEventListener("change", event => translatePage(event.target.value));

createModal();
setupSwipe();
renderProfile();
translatePage("tr");
