const salonData = {
  name: "Velvet Glow Salon",
  shortName: "Velvet Glow",
  tagline: "Style, care, and confidence for your everyday glow.",
  description:
    "Personalized beauty services in a welcoming salon space designed for modern grooming, self-care, and timeless style.",
  aboutTitle: "A salon built around comfort, style, and trust",
  aboutText:
    "At Velvet Glow Salon, we focus on thoughtful service, clean styling, and a relaxed atmosphere that makes every visit feel special. This template is intentionally simple, so you can reuse it for any shop by updating the details in this file.",
  phoneDisplay: "+91 98765 43210",
  phoneRaw: "919876543210",
  address: "12 Market Road, Near City Center, Your Town",
  whatsappMessage: "Hello, I would like to book an appointment.",
  mapQuery: "12 Market Road, Near City Center, Your Town",
  heroImage:
    "https://images.unsplash.com/photo-1560066984-138dadb4c035?auto=format&fit=crop&w=1200&q=80",
  accentImage:
    "https://images.unsplash.com/photo-1521590832167-7bcbfaa6381f?auto=format&fit=crop&w=900&q=80",
  services: [
    {
      name: "Haircut",
      price: "$18",
      description: "Fresh cuts styled to suit your face shape and daily routine."
    },
    {
      name: "Beard Trim",
      price: "$10",
      description: "Clean beard shaping and finishing for a sharp, polished look."
    },
    {
      name: "Facial",
      price: "$25",
      description: "Relaxing skin care treatment to refresh and revive your glow."
    },
    {
      name: "Hair Coloring",
      price: "$45",
      description: "Color touch-ups and full transformations with salon-quality care."
    }
  ],
  gallery: [
    {
      src: "https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?auto=format&fit=crop&w=1200&q=80",
      alt: "Salon styling chair and mirrors"
    },
    {
      src: "https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?auto=format&fit=crop&w=1200&q=80",
      alt: "Hair styling in progress"
    },
    {
      src: "https://images.unsplash.com/photo-1512496015851-a90fb38ba796?auto=format&fit=crop&w=1200&q=80",
      alt: "Salon interior with warm lighting"
    },
    {
      src: "https://images.unsplash.com/photo-1560869713-da86a9ec94d8?auto=format&fit=crop&w=1200&q=80",
      alt: "Beauty treatment setup"
    },
    {
      src: "https://images.unsplash.com/photo-1524504388940-b1c1722653e1?auto=format&fit=crop&w=1200&q=80",
      alt: "Client hair care service"
    },
    {
      src: "https://images.unsplash.com/photo-1500840216050-6ffa99d75160?auto=format&fit=crop&w=1200&q=80",
      alt: "Modern salon workspace"
    }
  ]
};

const setText = (id, value) => {
  const element = document.getElementById(id);
  if (element) {
    element.textContent = value;
  }
};

const setImage = (id, src, alt) => {
  const image = document.getElementById(id);
  if (image) {
    image.src = src;
    image.alt = alt;
  }
};

const createServiceCard = (service, index) => {
  const card = document.createElement("article");
  card.className = "service-card reveal";
  card.innerHTML = `
    <div class="service-icon">${index + 1}</div>
    <h3>${service.name}</h3>
    <p>${service.description}</p>
    <div class="service-price">${service.price}</div>
  `;
  return card;
};

const createGalleryItem = (item) => {
  const wrapper = document.createElement("div");
  wrapper.className = "gallery-item reveal";
  wrapper.innerHTML = `<img src="${item.src}" alt="${item.alt}">`;
  return wrapper;
};

const setupSiteContent = () => {
  document.title = salonData.name;

  setText("navBrand", salonData.shortName);
  setText("heroTitle", salonData.name);
  setText("heroTagline", salonData.tagline);
  setText("heroDescription", salonData.description);
  setText("aboutTitle", salonData.aboutTitle);
  setText("aboutText", salonData.aboutText);
  setText("addressText", salonData.address);

  setImage("heroImage", salonData.heroImage, `${salonData.name} main image`);
  setImage("heroAccentImage", salonData.accentImage, `${salonData.name} accent image`);

  const phoneHref = `tel:${salonData.phoneRaw}`;
  const whatsAppHref = `https://wa.me/${salonData.phoneRaw}?text=${encodeURIComponent(salonData.whatsappMessage)}`;
  const mapSrc = `https://www.google.com/maps?q=${encodeURIComponent(salonData.mapQuery)}&output=embed`;

  const phoneLink = document.getElementById("phoneLink");
  const callButton = document.getElementById("callButton");
  const whatsAppHero = document.getElementById("whatsAppHero");
  const whatsAppContact = document.getElementById("whatsAppContact");
  const floatingWhatsApp = document.getElementById("floatingWhatsApp");
  const mapFrame = document.getElementById("mapFrame");

  if (phoneLink) {
    phoneLink.href = phoneHref;
    phoneLink.textContent = salonData.phoneDisplay;
  }

  if (callButton) {
    callButton.href = phoneHref;
  }

  [whatsAppHero, whatsAppContact, floatingWhatsApp].forEach((link) => {
    if (link) {
      link.href = whatsAppHref;
    }
  });

  if (mapFrame) {
    mapFrame.src = mapSrc;
  }

  const servicesGrid = document.getElementById("servicesGrid");
  const galleryGrid = document.getElementById("galleryGrid");

  if (servicesGrid) {
    salonData.services.forEach((service, index) => {
      servicesGrid.appendChild(createServiceCard(service, index));
    });
  }

  if (galleryGrid) {
    salonData.gallery.forEach((item) => {
      galleryGrid.appendChild(createGalleryItem(item));
    });
  }
};

const setupNavigation = () => {
  const menuToggle = document.getElementById("menuToggle");
  const navLinks = document.getElementById("navLinks");

  if (!menuToggle || !navLinks) {
    return;
  }

  menuToggle.addEventListener("click", () => {
    const isOpen = navLinks.classList.toggle("is-open");
    menuToggle.setAttribute("aria-expanded", String(isOpen));
  });

  navLinks.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      navLinks.classList.remove("is-open");
      menuToggle.setAttribute("aria-expanded", "false");
    });
  });
};

const setupRevealAnimations = () => {
  const revealItems = document.querySelectorAll(".reveal");

  if (!("IntersectionObserver" in window)) {
    revealItems.forEach((item) => item.classList.add("is-visible"));
    return;
  }

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.16 }
  );

  revealItems.forEach((item) => observer.observe(item));
};

setupSiteContent();
setupNavigation();
setupRevealAnimations();
