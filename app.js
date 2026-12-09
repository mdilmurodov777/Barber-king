"use strict";

// Barcha rasmlar alohida URL manbalaridan olinadi.
// Eslatma: tashqi sayt rasmni o'chirsa, u yuklanmasligi mumkin.

const services = [
  { icon: "✂", name: "Classic Haircut", desc: "Klassik va ozoda soch turmagi.", price: "80 000 so‘m" },
  { icon: "⚡", name: "Fade Haircut", desc: "Zamonaviy fade va aniq o‘tishlar.", price: "100 000 so‘m" },
  { icon: "♛", name: "Haircut + Beard", desc: "Soch va soqol uchun kompleks xizmat.", price: "130 000 so‘m" },
  { icon: "✦", name: "Beard Styling", desc: "Soqolni tekislash va shakllantirish.", price: "60 000 so‘m" },
  { icon: "◆", name: "Premium Combo", desc: "To‘liq premium parvarish xizmati.", price: "170 000 so‘m" }
];

const hairstyles = [
  {
    id: 1, name: "Low Fade", category: "fade",
    description: "Yon tomonlardan pastdan boshlanadigan silliq fade.",
    price: "100 000 so‘m",
    image: "https://cdn.prod.website-files.com/6691f4c15ef1cd5c89763f60/6998a8d55f8e08ecf3543909_ChatGPT-Image-Aug-26-2025-09_13_16-PM.webp"
  },
  {
    id: 2, name: "Two Block", category: "modern",
    description: "Ustki qismi uzunroq, yonlari qisqa koreyscha uslub.",
    price: "110 000 so‘m",
    image: "https://miinhair.com/_next/image?q=75&url=%2Fimages%2Fservices%2Fkorean-mens-haircut%2Fmiddle-part.jpg&w=3840"
  },
  {
    id: 3, name: "Undercut", category: "classic",
    description: "Uzun ustki qism va keskin ajratilgan yon tomonlar.",
    price: "95 000 so‘m",
    image: "https://file.hstatic.net/200000053174/file/uu-diem-cua-undercut_f6e8ebf5d0db44398b7d5f3eddbdddb2_grande.jpeg"
  },
  {
    id: 4, name: "French Crop", category: "short",
    description: "Old tomonga tushadigan qisqa va teksturali turmak.",
    price: "90 000 so‘m",
    image: "https://baccet-2-zurren.s3.regru.cloud/trend/2026/01/img_696cd5da9b5d1.webp"
  },
  {
    id: 5, name: "Modern Mullet", category: "modern",
    description: "Orqa qismi uzunroq, zamonaviy mullet uslubi.",
    price: "110 000 so‘m",
    image: "https://media.haircelona.com/haircelona/2026/05/afro-mullet-portrait-hair-69fa591897741.webp"
  },
  {
    id: 6, name: "Skin Fade", category: "fade",
    description: "Terigacha tushirilgan juda silliq fade.",
    price: "110 000 so‘m",
    image: "https://cdn.stailer.ro/files/EYEBWCBV/portfolio/tuns-skin-fade-timisoara-1753026838-thumb.jpg"
  },
  {
    id: 7, name: "Taper Fade", category: "fade",
    description: "Chakka va ensa qismida tabiiy qisqarib boruvchi turmak.",
    price: "100 000 so‘m",
    image: "https://midtaperfade.com/wp-content/uploads/2024/11/Short-Fade-Haircuts-For-Men.jpg"
  },
  {
    id: 8, name: "Buzz Cut", category: "short",
    description: "Butun bosh bo‘ylab juda qisqa va sodda turmak.",
    price: "70 000 so‘m",
    image: "https://media.hairtical.com/2026/03/buzz-cut-faded-sides-frizz-control-69bcbd83e6912.webp"
  },
  {
    id: 9, name: "Curly Top Fade", category: "fade",
    description: "Jingalak ustki qism va silliq fade uyg‘unligi.",
    price: "110 000 so‘m",
    image: "https://media.hairtical.com/2026/03/cropped-fade-curly-top-69bcb8bb55de8.webp"
  },
  {
    id: 10, name: "Textured Crop", category: "modern",
    description: "Ustki qismida tekstura va hajm berilgan turmak.",
    price: "100 000 so‘m",
    image: "https://media.hairtical.com/2026/03/textured-french-crop-portrait-69b38c9d9695a.webp"
  },
  {
    id: 11, name: "High Fade", category: "fade",
    description: "Yon tomonlari yuqoriroq nuqtadan qisqartiriladi.",
    price: "100 000 so‘m",
    image: "https://i.pinimg.com/originals/f9/64/31/f964316b3a2bed0da01c063573eef376.jpg"
  },
  {
    id: 12, name: "Pompadour", category: "classic",
    description: "Old qismida baland hajm hosil qiluvchi klassik turmak.",
    price: "120 000 so‘m",
    image: "https://media.hairtical.com/2026/03/slicked-back-pompadour-hairstyle-69b4f0e9c5428.webp"
  },
  {
    id: 13, name: "Burst Fade", category: "fade",
    description: "Quloq atrofida yoy shaklida bajariladigan fade.",
    price: "110 000 so‘m",
    image: "https://cdn2.fabbon.com/uploads/image/file/35444/download__30_.webp"
  },
  {
    id: 14, name: "Edgar Cut", category: "modern",
    description: "Tekis old chiziq va qisqa yon tomonlar.",
    price: "100 000 so‘m",
    image: "https://i.pinimg.com/originals/59/dd/40/59dd40eca15c9b3e9e20bd4a0136b4e5.jpg"
  },
  {
    id: 15, name: "Slick Back", category: "classic",
    description: "Sochlar orqaga taralgan silliq klassik uslub.",
    price: "100 000 so‘m",
    image: "https://i.pinimg.com/originals/78/ed/0d/78ed0d4c4e59db2973ceace72a3dc425.jpg"
  },
  {
    id: 16, name: "Caesar Cut", category: "short",
    description: "Qisqa tekis old qismli qadimiy klassik turmak.",
    price: "85 000 so‘m",
    image: "https://www.tufishop.com.ua/images/thumbnails/1000/1000/detailed/182/11%D0%BA-min_4kev-3o.webp"
  },
  {
    id: 17, name: "Side Part", category: "classic",
    description: "Yon tomonga ajratilgan tartibli va elegant turmak.",
    price: "95 000 so‘m",
    image: "https://cdn.shopify.com/s/files/1/0899/2676/2789/files/Classy_Side_Part.jpg?v=1769120686"
  },
  {
    id: 18, name: "Crew Cut", category: "short",
    description: "Ustki qismi qisqa, yonlari saranjom turmak.",
    price: "80 000 so‘m",
    image: "https://media.hairtical.com/2026/03/crew-cut-haircut-69b4e3ffcd729.webp"
  },
  {
    id: 19, name: "Classic Taper", category: "classic",
    description: "Tabiiy ko‘rinishdagi klassik taper uslubi.",
    price: "90 000 so‘m",
    image: "https://i.pinimg.com/originals/2f/c2/da/2fc2da4fd09e097e6cf602dd6e3050a2.jpg"
  },
  {
    id: 20, name: "Curtains", category: "modern",
    description: "O‘rtadan ajratilgan, ikki tomonga tushuvchi turmak.",
    price: "100 000 so‘m",
    image: "https://media.hairtical.com/2026/03/curtain-haircut-center-part-69b387af9f5d9.webp"
  }
];

const barbers = [
  {
    name: "Azizbek Karimov",
    role: "Senior Barber",
    experience: "8 yillik tajriba",
    image: "https://www.barbershopivan.rs/images/team/barber-shop-ivan-belgrade-filip-slika.jpg"
  },
  {
    name: "Jasurbek Aliyev",
    role: "Fade Specialist",
    experience: "6 yillik tajriba",
    image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=700&q=85"
  },
  {
    name: "Sardor Rahimov",
    role: "Classic Barber",
    experience: "5 yillik tajriba",
    image: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=700&q=85"
  },
  {
    name: "Bekzod Ismoilov",
    role: "Hair Stylist",
    experience: "7 yillik tajriba",
    image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=700&q=85"
  },
  {
    name: "Diyorbek Xasanov",
    role: "Beard Specialist",
    experience: "4 yillik tajriba",
    image: "https://images.unsplash.com/photo-1501196354995-cbb51c65aaea?auto=format&fit=crop&w=700&q=85"
  },
  {
    name: "Farrux Qodirov",
    role: "Senior Stylist",
    experience: "9 yillik tajriba",
    image: "https://images.unsplash.com/photo-1519085360753-8daca2ff7f5a?auto=format&fit=crop&w=700&q=85"
  },
  {
    name: "Muhammadali Sobirov",
    role: "Modern Haircut Expert",
    experience: "5 yillik tajriba",
    image: "https://images.unsplash.com/photo-1504593811423-6dd665756598?auto=format&fit=crop&w=700&q=85"
  },
  {
    name: "Shoxrux Ergashev",
    role: "Barber",
    experience: "6 yillik tajriba",
    image: "https://images.unsplash.com/photo-1531384441138-2736e62e0919?auto=format&fit=crop&w=700&q=85"
  }
];

// Barcha loyiha rasmlari URL'lari bir-biridan farqli ekanini tekshirish.
function checkUniqueImages() {
  const allImages = [
    ...hairstyles.map(item => item.image),
    ...barbers.map(item => item.image)
  ];

  const duplicates = allImages.filter((url, index) => allImages.indexOf(url) !== index);

  if (duplicates.length) {
    console.error("Takrorlangan rasm URL'lari topildi:", [...new Set(duplicates)]);
    throw new Error("Rasmlar takrorlanmasligi sharti buzildi.");
  }

  console.info(
    `Tekshiruv muvaffaqiyatli: ${hairstyles.length} ta turmak va ${barbers.length} ta barber rasmi noyob URL bilan kiritilgan.`
  );
}

checkUniqueImages();

const servicesGrid = document.getElementById("servicesGrid");
const stylesGrid = document.getElementById("stylesGrid");
const barbersGrid = document.getElementById("barbersGrid");
const searchInput = document.getElementById("styleSearch");
const categoryFilter = document.getElementById("categoryFilter");
const modal = document.getElementById("styleModal");
const toast = document.getElementById("toast");

function renderServices() {
  servicesGrid.innerHTML = services.map(service => `
    <article class="service-card">
      <div class="service-icon">${service.icon}</div>
      <h3>${service.name}</h3>
      <p>${service.desc}</p>
      <strong>${service.price}</strong>
    </article>
  `).join("");
}

function renderStyles(items = hairstyles) {
  if (!items.length) {
    stylesGrid.innerHTML = `<div class="empty-state">Hech qanday turmak topilmadi.</div>`;
    return;
  }

  stylesGrid.innerHTML = items.map(style => `
    <article class="style-card">
      <div class="style-image">
        <img
          src="${style.image}"
          alt="${style.name} erkaklar soch turmagi"
          loading="lazy"
          data-image-id="${style.id}">
        <span class="style-tag">${style.category.toUpperCase()}</span>
      </div>
      <div class="style-info">
        <h3>${style.name}</h3>
        <p>${style.description}</p>
        <div class="style-bottom">
          <strong>${style.price}</strong>
          <button class="details-btn" data-style-id="${style.id}">Batafsil ko‘rish</button>
        </div>
      </div>
    </article>
  `).join("");

  document.getElementById("catalogNote").textContent =
    `${items.length} ta soch turmagi ko‘rsatilmoqda.`;
}

function renderBarbers() {
  barbersGrid.innerHTML = barbers.map((barber, index) => `
    <article class="barber-card">
      <img
        src="${barber.image}"
        alt="${barber.name} — barber portreti"
        loading="lazy"
        data-barber-id="${index}">
      <div class="barber-info">
        <h3>${barber.name}</h3>
        <p>${barber.role}</p>
        <p>${barber.experience}</p>
        <div class="barber-rating">★★★★★ <span>5.0</span></div>
      </div>
    </article>
  `).join("");
}

function filterStyles() {
  const query = searchInput.value.trim().toLowerCase();
  const category = categoryFilter.value;

  const filtered = hairstyles.filter(style => {
    const matchesName = style.name.toLowerCase().includes(query);
    const matchesCategory = category === "all" || style.category === category;
    return matchesName && matchesCategory;
  });

  renderStyles(filtered);
}

function openStyleModal(styleId) {
  const style = hairstyles.find(item => item.id === Number(styleId));
  if (!style) return;

  document.getElementById("modalImage").src = style.image;
  document.getElementById("modalImage").alt = style.name;
  document.getElementById("modalTitle").textContent = style.name;
  document.getElementById("modalDescription").textContent = style.description;
  document.getElementById("modalPrice").textContent = style.price;

  modal.classList.add("open");
  modal.setAttribute("aria-hidden", "false");
  document.body.style.overflow = "hidden";
}

function closeStyleModal() {
  modal.classList.remove("open");
  modal.setAttribute("aria-hidden", "true");
  document.body.style.overflow = "";
}

function showToast(message) {
  toast.textContent = message;
  toast.classList.add("show");

  window.clearTimeout(showToast.timeout);
  showToast.timeout = window.setTimeout(() => {
    toast.classList.remove("show");
  }, 2800);
}

// Turmak kartalaridagi batafsil tugmalari.
stylesGrid.addEventListener("click", event => {
  const button = event.target.closest("[data-style-id]");
  if (button) openStyleModal(button.dataset.styleId);
});

// Modalni yopish.
document.getElementById("closeModal").addEventListener("click", closeStyleModal);
modal.addEventListener("click", event => {
  if (event.target.hasAttribute("data-close-modal")) closeStyleModal();
});

document.addEventListener("keydown", event => {
  if (event.key === "Escape") closeStyleModal();
});

// Modal ichidagi band qilish tugmasi.
document.getElementById("modalBook").addEventListener("click", () => {
  closeStyleModal();
  document.getElementById("booking").scrollIntoView({ behavior: "smooth" });
});

// Qidiruv va kategoriya filtri.
searchInput.addEventListener("input", filterStyles);
categoryFilter.addEventListener("change", filterStyles);

// Tun-kun rejimi.
const themeToggle = document.getElementById("themeToggle");

themeToggle.addEventListener("click", () => {
  document.body.classList.toggle("light-theme");
  const isLight = document.body.classList.contains("light-theme");
  themeToggle.textContent = isLight ? "☀" : "☾";
});

// Mobil menyu.
const menuToggle = document.getElementById("menuToggle");
const navbar = document.getElementById("navbar");

menuToggle.addEventListener("click", () => {
  navbar.classList.toggle("open");
  menuToggle.textContent = navbar.classList.contains("open") ? "×" : "☰";
});

navbar.querySelectorAll("a").forEach(link => {
  link.addEventListener("click", () => {
    navbar.classList.remove("open");
    menuToggle.textContent = "☰";
  });
});

// Navbar faol bo‘limini belgilash.
navbar.querySelectorAll("a").forEach(link => {
  link.addEventListener("click", () => {
    navbar.querySelectorAll("a").forEach(item => item.classList.remove("active"));
    link.classList.add("active");
  });
});

// Yuqoridagi band qilish tugmasi.
document.getElementById("headerBooking").addEventListener("click", () => {
  document.getElementById("booking").scrollIntoView({ behavior: "smooth" });
});

// Sana tanlash: bugungi kundan oldingi sanalarni bloklash.
const dateInput = document.getElementById("bookingDate");
const today = new Date();
const localToday = [
  today.getFullYear(),
  String(today.getMonth() + 1).padStart(2, "0"),
  String(today.getDate()).padStart(2, "0")
].join("-");

dateInput.min = localToday;

// Telefon raqami uchun sodda tekshiruv.
function isValidPhone(phone) {
  const digits = phone.replace(/\D/g, "");
  return digits.length >= 9 && digits.length <= 13;
}

// Qabul formasini tekshirish.
document.getElementById("bookingForm").addEventListener("submit", event => {
  event.preventDefault();

  const name = document.getElementById("customerName").value.trim();
  const phone = document.getElementById("customerPhone").value.trim();
  const service = document.getElementById("bookingService").value;
  const date = dateInput.value;
  const message = document.getElementById("bookingMessage").value.trim();
  const formMessage = document.getElementById("formMessage");

  if (!name || !phone || !service || !date) {
    formMessage.textContent = "Iltimos, barcha majburiy maydonlarni to‘ldiring.";
    return;
  }

  if (!isValidPhone(phone)) {
    formMessage.textContent = "Telefon raqamini to‘g‘ri kiriting.";
    return;
  }

  if (date < localToday) {
    formMessage.textContent = "O‘tgan sanani tanlab bo‘lmaydi.";
    return;
  }

  // Hozircha bu demo forma: buyurtma serverga yuborilmaydi.
  const booking = {
    name,
    phone,
    service,
    date,
    message
  };

  console.log("Yangi qabul so‘rovi:", booking);

  formMessage.textContent =
    "So‘rovingiz tekshirildi. Bu demo versiya: yuborish uchun backend yoki Telegram bot ulash kerak.";

  showToast("Forma ma'lumotlari tekshirildi.");
  event.target.reset();
  dateInput.min = localToday;
});

// Rasmlar yuklanmasa, xato holatini ko‘rsatish.
document.addEventListener("error", event => {
  if (event.target.tagName !== "IMG") return;

  event.target.dataset.failed = "true";
  event.target.alt = `${event.target.alt} — rasm yuklanmadi`;
  event.target.style.opacity = "0.25";
}, true);

// Boshlang‘ich render.
renderServices();
renderStyles();
renderBarbers();