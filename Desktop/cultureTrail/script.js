// ===== CultureTrail - script.js (short version) =====
// The list "cultures" comes from data.js

var searchText = "", region = "All", letter = "", onlyFav = false;
var fav = JSON.parse(localStorage.getItem("fav")) || [];        // saved favourites
var recent = JSON.parse(localStorage.getItem("recent")) || [];  // recently viewed
var photos = [], photoNo = 0, homePhotos = [], cultureGallery = [];

// Boxes on a culture page: [name in data.js, heading]
var boxes = [["history", "Historical background"], ["location", "Geographical location"],
  ["identity", "Community and cultural identity"], ["languages", "Languages"],
  ["clothing", "Traditional clothing and jewellery"], ["food", "Food and cuisine"],
  ["festivals", "Festivals and celebrations"], ["music", "Music and dance"],
  ["religion", "Religion and beliefs"], ["art", "Art and architecture"],
  ["lifestyle", "Lifestyle and cultural practices"], ["significance", "Cultural significance"]];

// ---------- helpers ----------
function $(id) { return document.getElementById(id); }

function find(slug) {                       // find a culture by its slug
  for (var i = 0; i < cultures.length; i++) {
    if (cultures[i].slug === slug) { return cultures[i]; }
  }
}

function img(src, alt) {                    // photo (placeholder if missing)
  return '<img src="' + src + '" alt="' + alt + '" onerror="this.onerror=null;this.src=\'images/placeholder.svg\'">';
}

function cover(c) { return "images/" + c.slug + "/cover.jpg"; }

function btn(text, pressed, action, off) {  // one filter button
  return '<button aria-pressed="' + pressed + '"' + (off ? " disabled" : "") + ' onclick="' + action + '">' + text + '</button>';
}

// ---------- cards, search and filters ----------
function card(c) {
  var heart = (fav.indexOf(c.slug) === -1) ? "♡" : "♥";
  return '<div class="cardwrap"><a class="card" href="#/culture/' + c.slug + '">' +
    '<div class="imgbox">' + img(cover(c), "Photo of " + c.name) + '</div>' +
    '<div class="card-body"><span class="tag">' + c.region + '</span><h3>' + c.name + '</h3>' +
    '<p>' + c.introduction.substring(0, 90) + '...</p></div></a>' +
    '<button class="heart" onclick="toggleFav(\'' + c.slug + '\')">' + heart + '</button></div>';
}

function words(c) {                         // all the words we can search in
  return (c.name + " " + c.region + " " + c.otherNames.join(" ")).toLowerCase();
}

function matches(c) {                       // does this culture fit the choices?
  if (words(c).indexOf(searchText.toLowerCase()) === -1) { return false; }
  if (region !== "All" && c.region !== region) { return false; }
  if (letter !== "" && c.name.charAt(0) !== letter) { return false; }
  if (onlyFav && fav.indexOf(c.slug) === -1) { return false; }
  return true;
}

function showResults() {
  var html = "", count = 0, i;
  for (i = 0; i < cultures.length; i++) {
    if (matches(cultures[i])) { html += card(cultures[i]); count++; }
  }
  if (count === 0) {                        // friendly "not found" message
    html = '<div class="empty"><div class="big">🏔️</div><h3>No matching culture found</h3>' +
      '<p>Check the spelling or try a name like "Sherpa".</p>' +
      '<button onclick="clearAll()">Show all cultures</button></div>';
  }
  $("status").textContent = count ? "Showing " + count + " of " + cultures.length + " cultures" : "";
  $("results").innerHTML = html;
  $("clear").hidden = (searchText === "" && region === "All" && letter === "" && !onlyFav);

  // region buttons
  var names = ["All", "Himalayan", "Hill", "Terai"];
  html = "";
  for (i = 0; i < names.length; i++) {
    html += btn(names[i], region === names[i], "setRegion('" + names[i] + "')");
  }
  $("chips").innerHTML = html + btn("♥ Favourites", onlyFav, "onlyFav=!onlyFav;showResults()");

  // A-Z buttons (a letter is grey if no culture starts with it)
  var abc = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
  html = "";
  for (i = 0; i < 26; i++) {
    var used = false;
    for (var k = 0; k < cultures.length; k++) {
      if (cultures[k].name.charAt(0) === abc.charAt(i)) { used = true; }
    }
    html += btn(abc.charAt(i), letter === abc.charAt(i), "setLetter('" + abc.charAt(i) + "')", !used);
  }
  $("az").innerHTML = html;
}

function setRegion(r) { region = r; showResults(); }
function setLetter(l) { letter = (letter === l) ? "" : l; showResults(); }

function clearAll() {
  searchText = ""; region = "All"; letter = ""; onlyFav = false;
  $("search").value = "";
  $("suggestions").hidden = true;
  showResults();
}
$("clear").onclick = clearAll;

// Typing in the search box: show suggestions + update results
$("search").oninput = function () {
  searchText = $("search").value.trim();
  var html = "", found = 0;
  for (var i = 0; i < cultures.length; i++) {
    if (searchText !== "" && found < 6 && words(cultures[i]).indexOf(searchText.toLowerCase()) !== -1) {
      html += '<li onclick="openCulture(\'' + cultures[i].slug + '\')">' + cultures[i].name + ' <small>' + cultures[i].region + '</small></li>';
      found++;
    }
  }
  $("suggestions").innerHTML = html;
  $("suggestions").hidden = (found === 0);
  showResults();
};

function openCulture(slug) {
  $("suggestions").hidden = true;
  window.location.hash = "#/culture/" + slug;
}

// ---------- favourites (saved in the browser) ----------
function toggleFav(slug) {
  var place = fav.indexOf(slug);
  if (place === -1) { fav.push(slug); } else { fav.splice(place, 1); }
  localStorage.setItem("fav", JSON.stringify(fav));
  if ($("detail").hidden) { showResults(); showFeatured(); } else { showCulture(slug); }
}

// ---------- home page ----------
function showFeatured() {
  var list = ["newar", "sherpa", "tharu", "tamang", "gurung", "maithili"], html = "";
  for (var i = 0; i < list.length; i++) { html += card(find(list[i])); }
  $("featured").innerHTML = html;
}

function showRecent() {
  var html = "";
  for (var i = 0; i < recent.length; i++) {
    html += '<a href="#/culture/' + recent[i] + '">' + find(recent[i]).name + '</a>';
  }
  $("recent").hidden = (html === "");
  $("recent").innerHTML = "<h3>Recently viewed</h3><div>" + html + "</div>";
}

function buildHome() {                      // parts that never change
  var regions = ["Himalayan", "Hill", "Terai"], html = "", i;
  for (i = 0; i < 3; i++) {
    html += '<a class="region r-' + regions[i] + '" href="#/section/explore" onclick="setRegion(\'' + regions[i] + '\')">' +
      '<h3>' + regions[i] + '</h3><small>Explore ' + regions[i] + ' cultures</small></a>';
  }
  $("regionCards").innerHTML = html;
  $("countN").textContent = cultures.length;

  html = "";                                // home gallery = first 8 cover photos
  for (i = 0; i < 8; i++) {
    homePhotos.push({ src: cover(cultures[i]), caption: cultures[i].name });
    html += '<button onclick="openPhoto(homePhotos,' + i + ')">' + img(cover(cultures[i]), "Photo of " + cultures[i].name) +
      '<span>' + cultures[i].name + '</span></button>';
  }
  $("homeGallery").innerHTML = html;
}

// ---------- page of one culture ----------
function showCulture(slug) {
  var c = find(slug), n = cultures.indexOf(c), i;
  var prev = cultures[(n + cultures.length - 1) % cultures.length];
  var next = cultures[(n + 1) % cultures.length];
  var saved = fav.indexOf(slug) !== -1;

  var html = '<div class="d-hero">' + img(cover(c), "Main photo of " + c.name) +
    '<div class="d-title"><span class="tag">' + c.region + ' region</span><h1>' + c.name + '</h1></div></div>' +
    '<div class="d-bar"><a class="back" href="#/section/explore">← All cultures</a>' +
    '<button class="favbtn" aria-pressed="' + saved + '" onclick="toggleFav(\'' + slug + '\')">' + (saved ? "♥ Saved" : "♡ Save to favourites") + '</button></div>' +
    '<div class="d-body"><p class="lead">' + c.introduction + '</p>';

  for (i = 0; i < boxes.length; i++) {      // only boxes that have text
    if (c[boxes[i][0]]) { html += '<section class="sec"><h2>' + boxes[i][1] + '</h2><p>' + c[boxes[i][0]] + '</p></section>'; }
  }
  if (c.facts) {
    html += '<div class="facts"><h2>Interesting cultural facts</h2><ul>';
    for (i = 0; i < c.facts.length; i++) { html += '<li>' + c.facts[i] + '</li>'; }
    html += '</ul></div>';
  }

  html += '<h2>Photo gallery</h2><div class="mosaic">';   // photos 1.jpg, 2.jpg, 3.jpg
  cultureGallery = [];
  for (i = 1; i <= 3; i++) {
    var src = "images/" + slug + "/" + i + ".jpg", caption = c.name + ": photo " + i;
    cultureGallery.push({ src: src, caption: caption });
    html += '<button onclick="openPhoto(cultureGallery,' + (i - 1) + ')">' + img(src, caption) + '<span>' + caption + '</span></button>';
  }
  html += '</div><div class="pager"><a href="#/culture/' + prev.slug + '">← ' + prev.name + '</a>' +
    '<a href="#/culture/' + next.slug + '">' + next.name + ' →</a></div></div>';

  $("detail").innerHTML = html;
  document.title = c.name + " - CultureTrail";
}

// ---------- full-screen photo viewer ----------
function openPhoto(list, number) {
  photos = list;
  photoNo = number;
  showPhoto();
  $("lightbox").showModal();
}

function showPhoto() {
  $("lbImg").onerror = function () { $("lbImg").onerror = null; $("lbImg").src = "images/placeholder.svg"; };
  $("lbImg").src = photos[photoNo].src;
  $("lbCap").textContent = photos[photoNo].caption;
}

function movePhoto(step) {
  photoNo = (photoNo + step + photos.length) % photos.length;
  showPhoto();
}

$("lbPrev").onclick = function () { movePhoto(-1); };
$("lbNext").onclick = function () { movePhoto(1); };
$("lbClose").onclick = function () { $("lightbox").close(); };

// ---------- mobile menu ----------
$("burger").onclick = function () { $("menu").classList.toggle("open"); };
$("menu").onclick = function () { $("menu").classList.remove("open"); };

// ---------- changing pages: #/home  #/section/about  #/culture/newar ----------
function showPage() {
  var parts = (window.location.hash || "#/home").split("/");
  var kind = parts[1], target = parts[2];

  if (kind === "culture" && find(target)) {
    $("home").hidden = true;
    $("detail").hidden = false;
    showCulture(target);
    window.scrollTo(0, 0);
    var old = recent.indexOf(target);       // keep the 6 newest in "recently viewed"
    if (old !== -1) { recent.splice(old, 1); }
    recent.unshift(target);
    if (recent.length > 6) { recent.pop(); }
    localStorage.setItem("recent", JSON.stringify(recent));
  } else {
    $("detail").hidden = true;
    $("home").hidden = false;
    document.title = "CultureTrail - Discover the Cultures of Nepal";
    showRecent();
    showResults();
    showFeatured();
    if (kind === "section" && $(target)) {
      setTimeout(function () { $(target).scrollIntoView(); }, 30);
    } else {
      window.scrollTo(0, 0);
    }
  }
}

window.onhashchange = showPage;
buildHome();
showPage();