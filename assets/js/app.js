const profiles = [
  {
    id: "arta", name: "Arta, 23", age: 23,
    city: "Prishtinë", distance: 2,
    location: "⌖ Prishtinë · 2 km",
    bio: "Good coffee, long walks and conversations that go somewhere.",
    tags: ["☕ Coffee", "♫ Music", "✈ Travel"], photo: "photo-one"
  },
  {
    id: "luan", name: "Luan, 25", age: 25,
    city: "Prishtinë", distance: 4,
    location: "⌖ Prishtinë · 4 km",
    bio: "Into photography, spontaneous road trips and finding the best food spots.",
    tags: ["📷 Photography", "🚗 Road trips", "🍜 Food"], photo: "photo-two"
  },
  {
    id: "elira", name: "Elira, 22", age: 22,
    city: "Fushë Kosovë", distance: 6,
    location: "⌖ Fushë Kosovë · 6 km",
    bio: "Books, art galleries and playlists for every possible mood.",
    tags: ["📚 Books", "🎨 Art", "♫ Indie"], photo: "photo-three"
  },
  {
    id: "dren", name: "Dren, 26", age: 26,
    city: "Prishtinë", distance: 3,
    location: "⌖ Prishtinë · 3 km",
    bio: "Gym, good music and meaningful conversations. Here to meet someone real.",
    tags: ["🏋 Fitness", "♫ Music", "☕ Coffee"], photo: "photo-four"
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
    liked:"Beğenildi ♥",passed:"Profil geçildi",superliked:"Süper beğeni gönderildi ★",noProfiles:"Şimdilik gösterilecek profil kalmadı.",
    filterTitle:"Keşfetme filtreleri",age:"Yaş aralığı",minAge:"En küçük yaş",maxAge:"En büyük yaş",city:"Şehir",allCities:"Tüm şehirler",
    distance:"Maksimum mesafe",apply:"Filtreleri uygula",reset:"Sıfırla",close:"Kapat",details:"Profil detayları",
    noLikes:"Henüz kimseyi beğenmedin.",
    editProfile:"Profili düzenle",profileName:"İsim",profileAge:"Yaş",profileCity:"Şehir",profileBio:"Hakkında",profileInterests:"İlgi alanları",
    interestsHint:"Virgülle ayırarak yaz. Örn: Music, Travel, Coffee",profilePhotos:"Fotoğraflar",photoHint:"En fazla 6 fotoğraf seçebilirsin.",
    saveProfile:"Profili kaydet",cancel:"Vazgeç",profileCreated:"Profilin kaydedildi.",profileUpdated:"Profilin güncellendi.",
    invalidAge:"Yaş 18 ile 99 arasında olmalı.",invalidName:"Lütfen ismini gir.",photoLimit:"En fazla 6 fotoğraf seçebilirsin.",
    storageError:"Fotoğraflar kaydedilemedi. Daha az veya daha küçük fotoğraf dene.",
    removePhoto:"Kaldır",myProfile:"Benim profilim",notCreated:"Henüz profil oluşturmadın.",
    photoRequired:"Fotoğraf eklemek zorunlu değil.",languageSaved:"Dil tercihin kaydedildi."
  },
  sq: {
    discoverEyebrow:"NJERËZ TË RINJ, HISTORI TË REJA",discoverTitle:"Zbulo",profilesNearby:"Profile pranë teje",actionHint:"Shiko profilin para se të vendosësh",
    yourConnections:"LIDHJET E TUA",likesTitle:"Pëlqimet",likesEmptyTitle:"Ende nuk ka pëlqime",likesEmptyText:"Profilet që pëlqen do të shfaqen këtu.",
    yourConversations:"Bisedat e tua",messagesTitle:"Mesazhet",messagesEmptyTitle:"Ende nuk ka biseda",messagesEmptyText:"Bisedat do të shfaqen këtu kur të përputheni.",
    yourSpace:"HAPËSIRA JOTE",profileTitle:"Profili im",yourProfile:"Profili yt",profileSetupText:"Krijo profilin për të filluar përvojën DART.",createProfile:"Krijo profilin",
    locationSetting:"Vendndodhja dhe distanca",preferencesSetting:"Preferencat e zbulimit",privacySetting:"Privatësia dhe siguria",
    discoverButton:"Fillo të zbulosh",navDiscover:"Zbulo",navLikes:"Pëlqimet",navMessages:"Mesazhet",navProfile:"Profili",
    liked:"U pëlqye ♥",passed:"Profili u kalua",superliked:"Super pëlqim u dërgua ★",noProfiles:"Nuk ka profile të tjera për momentin.",
    filterTitle:"Filtrat",age:"Mosha",minAge:"Mosha minimale",maxAge:"Mosha maksimale",city:"Qyteti",allCities:"Të gjitha qytetet",
    distance:"Distanca maksimale",apply:"Apliko filtrat",reset:"Rivendos",close:"Mbyll",details:"Detajet e profilit",
    noLikes:"Nuk ke pëlqyer ende askënd.",
    editProfile:"Ndrysho profilin",profileName:"Emri",profileAge:"Mosha",profileCity:"Qyteti",profileBio:"Rreth meje",profileInterests:"Interesat",
    interestsHint:"Ndaji me presje. P.sh.: Music, Travel, Coffee",profilePhotos:"Fotografitë",photoHint:"Mund të zgjedhësh deri në 6 fotografi.",
    saveProfile:"Ruaj profilin",cancel:"Anulo",profileCreated:"Profili u ruajt.",profileUpdated:"Profili u përditësua.",
    invalidAge:"Mosha duhet të jetë nga 18 deri në 99.",invalidName:"Shkruaj emrin tënd.",photoLimit:"Mund të zgjedhësh deri në 6 fotografi.",
    storageError:"Fotografitë nuk mund të ruheshin. Provo fotografi më të vogla.",
    removePhoto:"Hiq",myProfile:"Profili im",notCreated:"Nuk ke krijuar ende profil.",
    photoRequired:"Shtimi i fotografisë nuk është i detyrueshëm.",languageSaved:"Gjuha u ruajt."
  },
  en: {
    discoverEyebrow:"NEW PEOPLE, NEW STORIES",discoverTitle:"Discover",profilesNearby:"Profiles near you",actionHint:"Take a look before you decide",
    yourConnections:"YOUR CONNECTIONS",likesTitle:"Likes",likesEmptyTitle:"No likes yet",likesEmptyText:"Profiles you like will appear here.",
    yourConversations:"YOUR CONVERSATIONS",messagesTitle:"Messages",messagesEmptyTitle:"No conversations yet",messagesEmptyText:"Your chats will appear here when you match.",
    yourSpace:"YOUR SPACE",profileTitle:"My profile",yourProfile:"Your profile",profileSetupText:"Create your profile to start your DART experience.",createProfile:"Create profile",
    locationSetting:"Location and distance",preferencesSetting:"Discovery preferences",privacySetting:"Privacy and safety",
    discoverButton:"Start discovering",navDiscover:"Discover",navLikes:"Likes",navMessages:"Messages",navProfile:"Profile",
    liked:"Liked ♥",passed:"Profile passed",superliked:"Super like sent ★",noProfiles:"No more profiles to show.",
    filterTitle:"Discovery filters",age:"Age range",minAge:"Minimum age",maxAge:"Maximum age",city:"City",allCities:"All cities",
    distance:"Maximum distance",apply:"Apply filters",reset:"Reset",close:"Close",details:"Profile details",
    noLikes:"You haven't liked anyone yet.",
    editProfile:"Edit profile",profileName:"Name",profileAge:"Age",profileCity:"City",profileBio:"About me",profileInterests:"Interests",
    interestsHint:"Separate with commas. E.g.: Music, Travel, Coffee",profilePhotos:"Photos",photoHint:"You can select up to 6 photos.",
    saveProfile:"Save profile",cancel:"Cancel",profileCreated:"Your profile has been saved.",profileUpdated:"Your profile has been updated.",
    invalidAge:"Age must be between 18 and 99.",invalidName:"Please enter your name.",photoLimit:"You can select up to 6 photos.",
    storageError:"Photos could not be saved. Try fewer or smaller images.",
    removePhoto:"Remove",myProfile:"My profile",notCreated:"You haven't created a profile yet.",
    photoRequired:"Adding a photo is optional.",languageSaved:"Language preference saved."
  },
  sr: {
    discoverEyebrow:"NOVI LJUDI, NOVE PRIČE",discoverTitle:"Otkrij",profilesNearby:"Profili u tvojoj blizini",actionHint:"Pogledaj profil pre odluke",
    yourConnections:"TVOJE VEZE",likesTitle:"Sviđanja",likesEmptyTitle:"Još nema sviđanja",likesEmptyText:"Profili koji ti se sviđaju pojaviće se ovde.",
    yourConversations:"TVOJI RAZGOVORI",messagesTitle:"Poruke",messagesEmptyTitle:"Još nema razgovora",messagesEmptyText:"Razgovori će se pojaviti ovde kada se poklopite.",
    yourSpace:"TVOJ PROSTOR",profileTitle:"Moj profil",yourProfile:"Tvoj profil",profileSetupText:"Kreiraj profil da započneš DART iskustvo.",createProfile:"Kreiraj profil",
    locationSetting:"Lokacija i udaljenost",preferencesSetting:"Podešavanja otkrivanja",privacySetting:"Privatnost i bezbednost",
    discoverButton:"Počni otkrivanje",navDiscover:"Otkrij",navLikes:"Sviđanja",navMessages:"Poruke",navProfile:"Profil",
    liked:"Sviđa ti se ♥",passed:"Profil preskočen",superliked:"Poslat super lajk ★",noProfiles:"Trenutno nema više profila.",
    filterTitle:"Filteri",age:"Starosni raspon",minAge:"Minimalna starost",maxAge:"Maksimalna starost",city:"Grad",allCities:"Svi gradovi",
    distance:"Maksimalna udaljenost",apply:"Primeni filtere",reset:"Poništi",close:"Zatvori",details:"Detalji profila",
    noLikes:"Još ti se niko ne sviđa.",
    editProfile:"Uredi profil",profileName:"Ime",profileAge:"Godine",profileCity:"Grad",profileBio:"O meni",profileInterests:"Interesovanja",
    interestsHint:"Odvoji zarezima. Npr.: Music, Travel, Coffee",profilePhotos:"Fotografije",photoHint:"Možeš izabrati do 6 fotografija.",
    saveProfile:"Sačuvaj profil",cancel:"Otkaži",profileCreated:"Profil je sačuvan.",profileUpdated:"Profil je ažuriran.",
    invalidAge:"Godine moraju biti između 18 i 99.",invalidName:"Unesi svoje ime.",photoLimit:"Možeš izabrati do 6 fotografija.",
    storageError:"Fotografije nisu sačuvane. Pokušaj sa manjim brojem ili manjim fotografijama.",
    removePhoto:"Ukloni",myProfile:"Moj profil",notCreated:"Još nisi kreirao profil.",
    photoRequired:"Fotografija nije obavezna.",languageSaved:"Jezik je sačuvan."
  }
};

const $ = id => document.getElementById(id);

function readStorage(key, fallback) {
  try {
    return JSON.parse(localStorage.getItem(key)) ?? fallback;
  } catch {
    return fallback;
  }
}

function writeStorage(key, value) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
    return true;
  } catch {
    return false;
  }
}

let currentLanguage = readStorage("dart_language_v014", "tr");
if (!translations[currentLanguage]) currentLanguage = "tr";

let currentProfile = 0;
let seenProfiles = new Set(readStorage("dart_seen_v014", []));
let likedProfiles = readStorage("dart_likes_v013", []);
let superLikedProfiles = readStorage("dart_superlikes_v013", []);
let ownProfile = readStorage("dart_own_profile_v014", null);

let filters = readStorage("dart_filters_v014", {
  minAge: 18, maxAge: 35, city: "all", distance: 50
});

let draftPhotos = [];

function t(key) {
  return translations[currentLanguage][key] || translations.en[key] || key;
}

function showToast(message) {
  const toast = $("toast");
  toast.textContent = message;
  toast.classList.add("show");
  clearTimeout(showToast.timer);
  showToast.timer = setTimeout(() => toast.classList.remove("show"), 2100);
}

function saveSeen() {
  writeStorage("dart_seen_v014", [...seenProfiles]);
}

function saveLikes() {
  writeStorage("dart_likes_v013", likedProfiles);
  writeStorage("dart_superlikes_v013", superLikedProfiles);
}

function translatePage(language) {
  currentLanguage = translations[language] ? language : "tr";
  document.documentElement.lang = currentLanguage;
  writeStorage("dart_language_v014", currentLanguage);

  $("languageSelect").value = currentLanguage;

  document.querySelectorAll("[data-i18n]").forEach(element => {
    const key = element.dataset.i18n;
    if (translations[currentLanguage][key]) {
      element.textContent = t(key);
    }
  });

  renderProfile();
  renderLikes();
  renderOwnProfile();
}

function getAvailableProfiles() {
  return profiles.filter(profile => {
    return profile.age >= filters.minAge &&
      profile.age <= filters.maxAge &&
      (filters.city === "all" || profile.city === filters.city) &&
      profile.distance <= filters.distance &&
      !seenProfiles.has(profile.id);
  });
}

function renderProfile() {
  const profile = getAvailableProfiles()[0];

  ["passButton", "likeButton", "superButton"].forEach(id => {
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
  saveSeen();

  if (action === "like" || action === "super") {
    const collection = action === "super" ? superLikedProfiles : likedProfiles;
    if (!collection.some(item => item.id === profile.id)) {
      collection.unshift(profile);
    }
    saveLikes();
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
  if (viewName === "profile") renderOwnProfile();

  window.scrollTo({ top: 0, behavior: "smooth" });
}

function renderLikes() {
  const section = $("likesView");
  let container = section.querySelector(".likes-list, .empty-state");
  if (!container) return;

  container.className = "likes-list";
  container.replaceChildren();

  const allLikes = [
    ...superLikedProfiles.map(profile => ({ ...profile, super: true })),
    ...likedProfiles.map(profile => ({ ...profile, super: false }))
  ];

  if (!allLikes.length) {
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
  if ($("dartModal")) return;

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
  modal.replaceChildren(content);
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
      <button type="button" class="modal-close" data-close-modal>×</button>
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
      showToast(t("invalidAge"));
      return;
    }

    filters = {
      minAge: min,
      maxAge: max,
      city: $("filterCity").value,
      distance: Number($("filterDistance").value)
    };

    writeStorage("dart_filters_v014", filters);
    seenProfiles.clear();
    saveSeen();
    closeModal();
    renderProfile();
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

/* PROFILE EDITOR */

function renderOwnProfile() {
  const container = $("profileView").querySelector(".own-profile");
  if (!container) return;

  container.replaceChildren();

  if (!ownProfile) {
    const avatar = document.createElement("div");
    avatar.className = "own-avatar";
    avatar.textContent = "＋";

    const title = document.createElement("h2");
    title.textContent = t("yourProfile");

    const description = document.createElement("p");
    description.textContent = t("notCreated");

    const button = document.createElement("button");
    button.className = "primary-button";
    button.textContent = t("createProfile");
    button.addEventListener("click", openProfileEditor);

    container.append(avatar, title, description, button);
    return;
  }

  const avatar = document.createElement("div");
  avatar.className = "own-avatar own-avatar-photo";

  if (ownProfile.photos?.[0]) {
    avatar.style.backgroundImage = `url("${ownProfile.photos[0]}")`;
    avatar.textContent = "";
  } else {
    avatar.textContent = ownProfile.name.charAt(0).toUpperCase();
  }

  const title = document.createElement("h2");
  title.textContent = `${ownProfile.name}, ${ownProfile.age}`;

  const city = document.createElement("p");
  city.textContent = `⌖ ${ownProfile.city}`;

  const bio = document.createElement("p");
  bio.textContent = ownProfile.bio || "";

  const tags = document.createElement("div");
  tags.className = "profile-tags own-profile-tags";

  ownProfile.interests.forEach(interest => {
    const span = document.createElement("span");
    span.textContent = interest;
    tags.appendChild(span);
  });

  const button = document.createElement("button");
  button.className = "primary-button";
  button.textContent = t("editProfile");
  button.addEventListener("click", openProfileEditor);

  container.append(avatar, title, city, bio, tags, button);

  if (ownProfile.photos?.length) {
    const gallery = document.createElement("div");
    gallery.className = "own-photo-gallery";

    ownProfile.photos.forEach(photo => {
      const image = document.createElement("img");
      image.src = photo;
      image.alt = "Profile photo";
      gallery.appendChild(image);
    });

    container.appendChild(gallery);
  }
}

function openProfileEditor() {
  draftPhotos = [...(ownProfile?.photos || [])];

  const panel = document.createElement("section");
  panel.className = "modal-panel profile-editor";

  panel.innerHTML = `
    <div class="modal-heading">
      <h2>${t("editProfile")}</h2>
      <button type="button" class="modal-close" data-close-modal>×</button>
    </div>

    <form id="profileForm">
      <label for="ownName">${t("profileName")}</label>
      <input id="ownName" name="name" maxlength="35" required value="${escapeAttribute(ownProfile?.name || "")}">

      <label for="ownAge">${t("profileAge")}</label>
      <input id="ownAge" name="age" type="number" min="18" max="99" required value="${ownProfile?.age || 18}">

      <label for="ownCity">${t("profileCity")}</label>
      <select id="ownCity" name="city">
        <option value="Prishtinë">Prishtinë</option>
        <option value="Fushë Kosovë">Fushë Kosovë</option>
        <option value="Prizren">Prizren</option>
        <option value="Pejë">Pejë</option>
        <option value="Gjakovë">Gjakovë</option>
        <option value="Ferizaj">Ferizaj</option>
        <option value="Gjilan">Gjilan</option>
        <option value="Mitrovicë">Mitrovicë</option>
      </select>

      <label for="ownBio">${t("profileBio")}</label>
      <textarea id="ownBio" name="bio" maxlength="400" rows="4">${escapeHTML(ownProfile?.bio || "")}</textarea>

      <label for="ownInterests">${t("profileInterests")}</label>
      <input id="ownInterests" name="interests" maxlength="180" placeholder="${t("interestsHint")}" value="${escapeAttribute((ownProfile?.interests || []).join(", "))}">

      <label>${t("profilePhotos")}</label>
      <p class="photo-hint">${t("photoHint")}</p>
      <div id="photoPreview" class="photo-preview"></div>

      <input id="ownPhotos" type="file" accept="image/*" multiple>

      <div class="modal-actions">
        <button type="button" class="secondary-button" id="cancelProfile">${t("cancel")}</button>
        <button type="submit" class="primary-button">${t("saveProfile")}</button>
      </div>
    </form>
  `;

  openModal(panel);

  $("ownCity").value = ownProfile?.city || "Prishtinë";
  renderPhotoPreview();

  $("ownPhotos").addEventListener("change", async event => {
    const files = [...event.target.files];
    const remaining = 6 - draftPhotos.length;

    if (files.length > remaining) {
      showToast(t("photoLimit"));
    }

    const selected = files.slice(0, remaining);

    try {
      for (const file of selected) {
        if (!file.type.startsWith("image/")) continue;
        const compressed = await compressImage(file);
        draftPhotos.push(compressed);
      }
      renderPhotoPreview();
    } catch (error) {
      showToast(t("storageError"));
    }

    event.target.value = "";
  });

  $("cancelProfile").addEventListener("click", closeModal);

  $("profileForm").addEventListener("submit", event => {
    event.preventDefault();

    const name = $("ownName").value.trim();
    const age = Number($("ownAge").value);
    const city = $("ownCity").value;
    const bio = $("ownBio").value.trim();
    const interests = $("ownInterests").value
      .split(",")
      .map(item => item.trim())
      .filter(Boolean)
      .slice(0, 12);

    if (!name) {
      showToast(t("invalidName"));
      return;
    }

    if (!Number.isInteger(age) || age < 18 || age > 99) {
      showToast(t("invalidAge"));
      return;
    }

    const previous = ownProfile;

    ownProfile = { name, age, city, bio, interests, photos: draftPhotos };

    if (!writeStorage("dart_own_profile_v014", ownProfile)) {
      ownProfile = previous;
      showToast(t("storageError"));
      return;
    }

    closeModal();
    renderOwnProfile();
    showToast(previous ? t("profileUpdated") : t("profileCreated"));
  });
}

function renderPhotoPreview() {
  const container = $("photoPreview");
  if (!container) return;

  container.replaceChildren();

  draftPhotos.forEach((photo, index) => {
    const wrapper = document.createElement("div");
    wrapper.className = "photo-preview-item";

    const image = document.createElement("img");
    image.src = photo;
    image.alt = `Photo ${index + 1}`;

    const remove = document.createElement("button");
    remove.type = "button";
    remove.textContent = "×";
    remove.setAttribute("aria-label", t("removePhoto"));
    remove.addEventListener("click", () => {
      draftPhotos.splice(index, 1);
      renderPhotoPreview();
    });

    wrapper.append(image, remove);
    container.appendChild(wrapper);
  });
}

function compressImage(file) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();

    reader.onerror = reject;

    reader.onload = () => {
      const image = new Image();

      image.onerror = reject;

      image.onload = () => {
        const maxSize = 1000;
        const scale = Math.min(1, maxSize / Math.max(image.width, image.height));

        const canvas = document.createElement("canvas");
        canvas.width = Math.round(image.width * scale);
        canvas.height = Math.round(image.height * scale);

        const context = canvas.getContext("2d");
        context.drawImage(image, 0, 0, canvas.width, canvas.height);

        resolve(canvas.toDataURL("image/jpeg", 0.76));
      };

      image.src = reader.result;
    };

    reader.readAsDataURL(file);
  });
}

function escapeHTML(value) {
  return String(value).replace(/[&<>"']/g, char => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;",
    '"': "&quot;", "'": "&#39;"
  })[char]);
}

function escapeAttribute(value) {
  return escapeHTML(value);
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

/* EVENT LISTENERS */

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
$("editProfileButton").addEventListener("click", openProfileEditor);
$("languageSelect").addEventListener("change", event => translatePage(event.target.value));

/* START */

filters = { ...filters };
createModal();
setupSwipe();

translatePage(currentLanguage);
renderProfile();
renderLikes();
renderOwnProfile();
