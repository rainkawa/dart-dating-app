const profiles = [
  {
    name: "Arta, 23",
    location: "⌖ Prishtinë · 2 km",
    bio: "Good coffee, long walks and conversations that go somewhere.",
    tags: ["☕ Coffee", "♫ Music", "✈ Travel"],
    photo: "photo-one"
  },
  {
    name: "Luan, 25",
    location: "⌖ Prishtinë · 4 km",
    bio: "Into photography, spontaneous road trips and finding the best food spots.",
    tags: ["📷 Photography", "🚗 Road trips", "🍜 Food"],
    photo: "photo-two"
  },
  {
    name: "Elira, 22",
    location: "⌖ Fushë Kosovë · 6 km",
    bio: "Books, art galleries and playlists for every possible mood.",
    tags: ["📚 Books", "🎨 Art", "♫ Indie"],
    photo: "photo-three"
  },
  {
    name: "Dren, 26",
    location: "⌖ Prishtinë · 3 km",
    bio: "Gym, good music and meaningful conversations. Here to meet someone real.",
    tags: ["🏋 Fitness", "♫ Music", "☕ Coffee"],
    photo: "photo-four"
  }
];

const translations = {
  tr: {
    discoverEyebrow:"YENİ İNSANLAR, YENİ HİKÂYELER",discoverTitle:"Keşfet",profilesNearby:"Yakınındaki profiller",verified:"Doğrulanmış",actionHint:"Karar vermek için profili incele",
    yourConnections:"BAĞLANTILARIN",likesTitle:"Beğeniler",likesEmptyTitle:"İlk beğenini bekliyoruz",likesEmptyText:"Beğendiğin profiller burada görünecek.",
    yourConversations:"SOHBETLERİN",messagesTitle:"Mesajlar",messagesEmptyTitle:"Henüz sohbet yok",messagesEmptyText:"Eşleştiğinde sohbetlerin burada görünecek.",
    yourSpace:"SENİN ALANIN",profileTitle:"Profilim",yourProfile:"Profilin",profileSetupText:"DART deneyimine başlamak için profilini oluştur.",createProfile:"Profil oluştur",
    locationSetting:"Konum ve mesafe",preferencesSetting:"Keşfetme tercihleri",privacySetting:"Gizlilik ve güvenlik",
    discoverButton:"Keşfetmeye başla",navDiscover:"Keşfet",navLikes:"Beğeniler",navMessages:"Mesajlar",navProfile:"Profil",
    liked:"Beğenildi ♥",passed:"Profil geçildi",superliked:"Süper beğeni gönderildi ★",empty:"Şimdilik başka profil yok."
  },
  sq: {
    discoverEyebrow:"NJERËZ TË RINJ, HISTORI TË REJA",discoverTitle:"Zbulo",profilesNearby:"Profile pranë teje",verified:"Verifikuar",actionHint:"Shiko profilin para se të vendosësh",
    yourConnections:"LIDHJET E TUA",likesTitle:"Pëlqimet",likesEmptyTitle:"Po presim pëlqimin tënd të parë",likesEmptyText:"Profilet që pëlqen do të shfaqen këtu.",
    yourConversations:"Bisedat e tua",messagesTitle:"Mesazhet",messagesEmptyTitle:"Ende nuk ka biseda",messagesEmptyText:"Bisedat do të shfaqen këtu kur të përputheni.",
    yourSpace:"HAPËSIRA JOTE",profileTitle:"Profili im",yourProfile:"Profili yt",profileSetupText:"Krijo profilin për të filluar përvojën DART.",createProfile:"Krijo profilin",
    locationSetting:"Vendndodhja dhe distanca",preferencesSetting:"Preferencat e zbulimit",privacySetting:"Privatësia dhe siguria",
    discoverButton:"Fillo të zbulosh",navDiscover:"Zbulo",navLikes:"Pëlqimet",navMessages:"Mesazhet",navProfile:"Profili",
    liked:"U pëlqye ♥",passed:"Profili u kalua",superliked:"Super pëlqim u dërgua ★",empty:"Nuk ka profile të tjera tani."
  },
  en: {
    discoverEyebrow:"NEW PEOPLE, NEW STORIES",discoverTitle:"Discover",profilesNearby:"Profiles near you",verified:"Verified",actionHint:"Take a look before you decide",
    yourConnections:"YOUR CONNECTIONS",likesTitle:"Likes",likesEmptyTitle:"Waiting for your first like",likesEmptyText:"Profiles you like will appear here.",
    yourConversations:"YOUR CONVERSATIONS",messagesTitle:"Messages",messagesEmptyTitle:"No conversations yet",messagesEmptyText:"Your chats will appear here when you match.",
    yourSpace:"YOUR SPACE",profileTitle:"My profile",yourProfile:"Your profile",profileSetupText:"Create your profile to start your DART experience.",createProfile:"Create profile",
    locationSetting:"Location and distance",preferencesSetting:"Discovery preferences",privacySetting:"Privacy and safety",
    discoverButton:"Start discovering",navDiscover:"Discover",navLikes:"Likes",navMessages:"Messages",navProfile:"Profile",
    liked:"Liked ♥",passed:"Profile passed",superliked:"Super like sent ★",empty:"No more profiles for now."
  },
  sr: {
    discoverEyebrow:"NOVI LJUDI, NOVE PRIČE",discoverTitle:"Otkrij",profilesNearby:"Profili u tvojoj blizini",verified:"Verifikovano",actionHint:"Pogledaj profil pre odluke",
    yourConnections:"TVOJE VEZE",likesTitle:"Sviđanja",likesEmptyTitle:"Čekamo tvoje prvo sviđanje",likesEmptyText:"Profili koji ti se sviđaju pojaviće se ovde.",
    yourConversations:"TVOJI RAZGOVORI",messagesTitle:"Poruke",messagesEmptyTitle:"Još nema razgovora",messagesEmptyText:"Razgovori će se pojaviti ovde kada se poklopite.",
    yourSpace:"TVOJ PROSTOR",profileTitle:"Moj profil",yourProfile:"Tvoj profil",profileSetupText:"Kreiraj profil da započneš DART iskustvo.",createProfile:"Kreiraj profil",
    locationSetting:"Lokacija i udaljenost",preferencesSetting:"Podešavanja otkrivanja",privacySetting:"Privatnost i bezbednost",
    discoverButton:"Počni otkrivanje",navDiscover:"Otkrij",navLikes:"Sviđanja",navMessages:"Poruke",navProfile:"Profil",
    liked:"Sviđa ti se ♥",passed:"Profil preskočen",superliked:"Poslat super lajk ★",empty:"Trenutno nema više profila."
  }
};

let currentProfile = 0;
let currentLanguage = "tr";

const $ = (id) => document.getElementById(id);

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
  document.querySelectorAll("[data-i18n]").forEach((element) => {
    const key = element.dataset.i18n;
    if (translations[currentLanguage][key]) {
      element.textContent = translations[currentLanguage][key];
    }
  });
  renderProfile();
}

function renderProfile() {
  const profile = profiles[currentProfile];
  if (!profile) {
    $("profileName").textContent = "DART";
    $("profileLocation").textContent = "";
    $("profileBio").textContent = translations[currentLanguage].empty;
    $("profileTags").innerHTML = "";
    $("profilePhoto").className = "profile-photo";
    $("photoCount").textContent = "—";
    return;
  }
  $("profileName").textContent = profile.name;
  $("profileLocation").textContent = profile.location;
  $("profileBio").textContent = profile.bio;
  $("profileTags").innerHTML = profile.tags.map(tag => `<span>${tag}</span>`).join("");
  $("profilePhoto").className = `profile-photo ${profile.photo}`;
  $("photoCount").textContent = `${currentProfile + 1} / ${profiles.length}`;
}

function nextProfile(action) {
  const messages = translations[currentLanguage];
  if (action === "like") showToast(messages.liked);
  if (action === "pass") showToast(messages.passed);
  if (action === "super") showToast(messages.superliked);
  currentProfile = (currentProfile + 1) % profiles.length;
  renderProfile();
}

function switchView(viewName) {
  document.querySelectorAll(".view").forEach(view => view.classList.remove("active"));
  const target = $(`${viewName}View`);
  if (target) target.classList.add("active");

  document.querySelectorAll(".nav-item").forEach(button => {
    button.classList.toggle("active", button.dataset.view === viewName);
  });
  window.scrollTo({ top: 0, behavior: "smooth" });
}

document.querySelectorAll("[data-view]").forEach(button => {
  button.addEventListener("click", () => switchView(button.dataset.view));
});

document.querySelectorAll("[data-go]").forEach(button => {
  button.addEventListener("click", () => switchView(button.dataset.go));
});

$("passButton").addEventListener("click", () => nextProfile("pass"));
$("likeButton").addEventListener("click", () => nextProfile("like"));
$("superButton").addEventListener("click", () => nextProfile("super"));
$("infoButton").addEventListener("click", () => showToast("Profil detayları sonraki sürümde."));
$("filterButton").addEventListener("click", () => showToast("Filtreler V0.2 sürümünde eklenecek."));
$("editProfileButton").addEventListener("click", () => showToast("Profil oluşturma V0.2 sürümünde eklenecek."));
$("languageSelect").addEventListener("change", (event) => translatePage(event.target.value));

renderProfile();
translatePage("tr");
