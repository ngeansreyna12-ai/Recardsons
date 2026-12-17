const photos = [
    "images/one-bed-1.jpg",
    "images/one-bed-2.jpg",
    "images/one-bed-3.jpg",
    "images/one-bed-4.jpg",
    "images/one-bed-5.jpg",
    "images/one-bed-6.jpg",
    "images/one-bed-7.jpg",
    "images/one-bed-8.jpg",
    "images/one-bed-9.jpg",
  ],
  facilities = [
    "images/facility-1.jpg",
    "images/facility-2.jpg",
    "images/facility-3.jpg",
  ];
const twoBedPhotos = [
  "images/two-bed-1.jpg",
  "images/two-bed-2.jpg",
  "images/two-bed-3.jpg",
];
const threeBedPhotos = [
  "images/three-bed-1.jpg",
  "images/three-bed-2.jpg",
  "images/three-bed-3.jpg",
];
const penthousePhotos = [
  "images/penthouse-1.jpg",
  "images/penthouse-2.jpg",
  "images/penthouse-3.jpg",
];
const listings = [
  {
    id: "1BR",
    bed: 1,
    name: "One-bedroom residence",
    size: "45 sqm",
    price: 600,
    desc: "A comfortable one-bedroom serviced residence with a living and dining area and kitchen.",
    features: ["One bedroom", "45 sqm", "Starting from USD 600 per month"],
  },
  {
    id: "2BR",
    bed: 2,
    name: "Two-bedroom residence",
    size: "113 sqm",
    price: 1000,
    desc: "A spacious two-bedroom residence offering extra room for work and everyday life.",
    features: ["Two bedrooms", "113 sqm", "Starting from USD 1,000 per month"],
  },
  {
    id: "3BR",
    bed: 3,
    name: "Three-bedroom residence",
    size: "130 sqm",
    price: 1300,
    desc: "A generous three-bedroom residence for those who appreciate space and flexibility.",
    features: [
      "Three bedrooms",
      "130 sqm",
      "Starting from USD 1,300 per month",
    ],
  },
  {
    id: "PENT",
    bed: 4,
    name: "Penthouse residence",
    size: "225 sqm",
    price: 4000,
    desc: "An expansive penthouse option for elevated serviced living in BKK1.",
    features: ["Penthouse", "225 sqm", "Starting from USD 4,000 per month"],
  },
];
document.getElementById("heroImg").src = facilities[0];
document.getElementById("introImg").src = facilities[1];
document.getElementById("year").textContent = new Date().getFullYear();
const cards = document.getElementById("cards"),
  detail = document.getElementById("detail"),
  select = document.getElementById("residenceSelect");
listings.forEach((x) =>
  select.add(
    new Option(`${x.name} · from $${x.price.toLocaleString()}/month`, x.name),
  ),
);
const placeholder =
  '<div class="placeholder"><span>RICHARDSONS</span><strong>Residence photography</strong><small>Available on enquiry</small></div>';
function render(f) {
  cards.innerHTML = listings
    .filter((x) => f === "all" || x.bed === Number(f))
    .map(
      (x) =>
        `<article class="card"><div class="card-media">${x.id === "1BR" ? `<img src="${photos[0]}" alt="One-bedroom residence living room and dining area">` : x.id === "2BR" ? `<img src="${twoBedPhotos[0]}" alt="Two-bedroom residence living area">` : x.id === "3BR" ? `<img src="${threeBedPhotos[0]}" alt="Three-bedroom residence living area">` : x.id === "PENT" ? `<img src="${penthousePhotos[0]}" alt="Penthouse residence living area">` : placeholder}</div><div class="card-body"><h3>${x.name}</h3><p class="facts">${x.size} · ${x.bed === 4 ? "Penthouse" : x.bed + " bedroom" + (x.bed > 1 ? "s" : "")}</p><div class="card-bottom"><div class="price">From $${x.price.toLocaleString()} <small>USD / month</small></div><button class="linkbtn" data-id="${x.id}">View photos & details ↗</button></div></div></article>`,
    )
    .join("");
  cards
    .querySelectorAll("[data-id]")
    .forEach((b) =>
      b.addEventListener("click", () => openDetail(b.dataset.id)),
    );
}
render("all");
document.querySelectorAll(".filter").forEach((b) =>
  b.addEventListener("click", () => {
    document.querySelectorAll(".filter").forEach((t) => {
      t.classList.remove("active");
      t.setAttribute("aria-pressed", "false");
    });
    b.classList.add("active");
    b.setAttribute("aria-pressed", "true");
    render(b.dataset.filter);
  }),
);
function openDetail(id) {
  const x = listings.find((t) => t.id === id);
  if (!x) return;
  document.getElementById("detailTitle").textContent = x.name;
  document.getElementById("detailFacts").textContent = x.size;
  document.getElementById("detailPrice").textContent =
    `Starting from $${x.price.toLocaleString()} USD / month`;
  document.getElementById("detailDesc").textContent = x.desc;
  document.getElementById("detailFeatures").innerHTML = x.features
    .map((t) => `<li>${t}</li>`)
    .join("");
  const media = document.getElementById("detailMedia");
  if (id === "1BR" || id === "2BR" || id === "3BR" || id === "PENT") {
    const gallery =
      id === "1BR"
        ? photos
        : id === "2BR"
          ? twoBedPhotos
          : id === "3BR"
            ? threeBedPhotos
            : penthousePhotos;
    const label =
      id === "1BR"
        ? "One-bedroom"
        : id === "2BR"
          ? "Two-bedroom"
          : id === "3BR"
            ? "Three-bedroom"
            : "Penthouse";
    media.innerHTML = `<div class="room-gallery"><img id="roomMain" src="${gallery[0]}" alt="${label} residence interior"><div class="room-thumbs">${gallery.map((src, i) => `<button class="room-thumb ${i === 0 ? "selected" : ""}" data-index="${i}" aria-label="Show ${label.toLowerCase()} photo ${i + 1}" aria-pressed="${i === 0}"><img src="${src}" alt="${label} interior view ${i + 1}"></button>`).join("")}</div></div>`;
    media.querySelectorAll(".room-thumb").forEach((b) =>
      b.addEventListener("click", () => {
        media.querySelector("#roomMain").src = gallery[Number(b.dataset.index)];
        media.querySelectorAll(".room-thumb").forEach((t) => {
          t.classList.toggle("selected", t === b);
          t.setAttribute("aria-pressed", String(t === b));
        });
      }),
    );
  } else media.innerHTML = placeholder;
  document.getElementById("detailEnquire").onclick = () => {
    select.value = x.name;
    detail.close();
  };
  detail.showModal();
}
document.getElementById("detailClose").onclick = () => detail.close();
detail.addEventListener("click", (e) => {
  if (e.target === detail) detail.close();
});
const facilityNames = [
  "Rooftop infinity swimming pool",
  "Fitness centre",
  "Outdoor swimming pool",
];
document.getElementById("facilitiesGrid").innerHTML = facilities
  .map(
    (src, i) =>
      `<button class="gallery-item" data-photo="${i}" aria-label="Open ${facilityNames[i]} photo"><img src="${src}" alt="${facilityNames[i]}" loading="lazy"><span>${facilityNames[i]}</span></button>`,
  )
  .join("");
const viewer = document.getElementById("viewer");
let active = 0;
function showPhoto(i) {
  active = (i + facilities.length) % facilities.length;
  document.getElementById("viewerImg").src = facilities[active];
  document.getElementById("viewerImg").alt = facilityNames[active];
  document.getElementById("viewerCaption").textContent =
    `${facilityNames[active]} · ${active + 1} / 3`;
}
document.querySelectorAll("[data-photo]").forEach(
  (b) =>
    (b.onclick = () => {
      showPhoto(Number(b.dataset.photo));
      viewer.showModal();
    }),
);
document.getElementById("prevPhoto").onclick = () => showPhoto(active - 1);
document.getElementById("nextPhoto").onclick = () => showPhoto(active + 1);
document.getElementById("closePhoto").onclick = () => viewer.close();
viewer.addEventListener("click", (e) => {
  if (e.target === viewer) viewer.close();
});
viewer.addEventListener("keydown", (e) => {
  if (e.key === "ArrowRight") showPhoto(active + 1);
  if (e.key === "ArrowLeft") showPhoto(active - 1);
});
const menuBtn = document.getElementById("menuBtn"),
  mobileNav = document.getElementById("mobileNav");
menuBtn.onclick = () => {
  const open = mobileNav.classList.toggle("open");
  menuBtn.setAttribute("aria-expanded", String(open));
  menuBtn.textContent = open ? "×" : "☰";
};
mobileNav.querySelectorAll("a").forEach(
  (a) =>
    (a.onclick = () => {
      mobileNav.classList.remove("open");
      menuBtn.setAttribute("aria-expanded", "false");
      menuBtn.textContent = "☰";
    }),
);
document.getElementById("enquiry").onsubmit = (e) => {
  e.preventDefault();
  const f = new FormData(e.currentTarget);
  const subject = "Richardsons enquiry: " + f.get("residence");
  const body = `Name: ${f.get("name")}
Email: ${f.get("email")}
Phone: ${f.get("phone")}
Residence: ${f.get("residence")}
Message: ${f.get("message")}`;
  location.href =
    "mailto:cheyvattana.chun@aps.com.kh?subject=" +
    encodeURIComponent(subject) +
    "&body=" +
    encodeURIComponent(body);
};
if ("IntersectionObserver" in window) {
  const ob = new IntersectionObserver((es) =>
    es.forEach((e) => {
      if (e.isIntersecting) {
        e.target.classList.add("visible");
        ob.unobserve(e.target);
      }
    }),
  );
  document.querySelectorAll(".reveal").forEach((e) => ob.observe(e));
} else
  document
    .querySelectorAll(".reveal")
    .forEach((e) => e.classList.add("visible"));
