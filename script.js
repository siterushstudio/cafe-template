const content = window.siteContent;

function whatsappUrl() {
  const message = encodeURIComponent(content.contact.whatsappMessage);
  return `https://wa.me/${content.contact.whatsappNumber}?text=${message}`;
}

function setText(selector, value) {
  const node = document.querySelector(selector);
  if (node) node.textContent = value;
}

function setLink(selector, href) {
  const node = document.querySelector(selector);
  if (node) node.href = href;
}

function buildHeader() {
  const header = document.querySelector("[data-header]");
  if (!header) return;

  const currentPage = location.pathname.split("/").pop() || "index.html";
  const links = content.nav.map((item) => {
    const active = item.href === currentPage ? "active" : "";
    return `<a class="${active}" href="${item.href}">${item.label}</a>`;
  }).join("");

  const initials = content.cafeName
    .split(/\s+/)
    .filter(Boolean)
    .map((word) => word[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();

  header.innerHTML = `
    <a class="brand" href="index.html" aria-label="${content.cafeName} home">
      <span class="brand-mark">${initials}</span>
      <span>${content.cafeName}</span>
    </a>
    <button class="nav-toggle" type="button" aria-label="Open menu" aria-expanded="false">
      <span></span><span></span>
    </button>
    <nav class="site-nav" aria-label="Main navigation">${links}</nav>
  `;

  const toggle = header.querySelector(".nav-toggle");
  const nav = header.querySelector(".site-nav");
  toggle.addEventListener("click", () => {
    const open = nav.classList.toggle("open");
    toggle.setAttribute("aria-expanded", String(open));
  });
}

function populateSharedText() {
  document.title = `${content.cafeName} | Premium Modern Cafe`;
  setText("[data-cafe-name]", content.cafeName);
  setText("[data-tagline]", content.tagline);
  setText("[data-contact-location]", content.contact.location);
  setText("[data-contact-phone]", content.contact.phone);
  setText("[data-contact-hours]", content.contact.hours);
  setText("[data-contact-order]", content.contact.orderButton);
  setText("[data-contact-call]", content.contact.callButton);
  setLink("[data-whatsapp-link]", whatsappUrl());
  setLink("[data-phone-link]", content.contact.phoneHref);
}

function pageHero() {
  const hero = document.querySelector("[data-home-hero]");
  if (!hero) return;
  hero.style.setProperty("--hero-image", `url("${content.hero.image}")`);
  setText("[data-hero-eyebrow]", content.hero.eyebrow);
  setText("[data-hero-heading]", content.hero.heading);
  setText("[data-hero-text]", content.hero.text);
  setText("[data-hero-primary]", content.hero.primaryButton);
  setText("[data-hero-secondary]", content.hero.secondaryButton);
}

function homeSections() {
  setText("[data-about-eyebrow]", content.about.eyebrow);
  setText("[data-about-heading]", content.about.heading);
  setText("[data-about-text]", content.about.text);
  setText("[data-featured-eyebrow]", content.featured.eyebrow);
  setText("[data-featured-heading]", content.featured.heading);
  setText("[data-featured-button]", content.featured.button);
  setText("[data-gallery-eyebrow]", content.galleryPreview.eyebrow);
  setText("[data-gallery-heading]", content.galleryPreview.heading);
  setText("[data-gallery-button]", content.galleryPreview.button);
  setText("[data-cta-heading]", content.cta.heading);
  setText("[data-cta-text]", content.cta.text);
  setText("[data-cta-primary]", content.cta.primaryButton);
  setText("[data-cta-secondary]", content.cta.secondaryButton);
}

function allItems() {
  return content.menu.flatMap((group) => group.items.map((item) => ({
    ...item,
    category: group.category
  })));
}

function renderFeaturedMenu() {
  const target = document.querySelector("[data-featured-menu]");
  if (!target) return;
  target.innerHTML = allItems()
    .filter((item) => item.featured)
    .slice(0, 4)
    .map(menuCard)
    .join("");
}

function menuCard(item) {
  return `
    <article class="menu-card reveal">
      <div>
        <span class="menu-category">${item.category}</span>
        <h3>${item.name}</h3>
        <p>${item.description}</p>
      </div>
      <strong>${item.price}</strong>
    </article>
  `;
}

function renderFullMenu() {
  const target = document.querySelector("[data-full-menu]");
  if (!target) return;
  setText("[data-menu-eyebrow]", content.menuPage.eyebrow);
  setText("[data-menu-heading]", content.menuPage.heading);
  setText("[data-menu-text]", content.menuPage.text);

  target.innerHTML = content.menu.map((group) => `
    <section class="menu-group reveal">
      <div class="section-heading compact">
        <span>${group.category}</span>
      </div>
      <div class="menu-grid">
        ${group.items.map((item) => menuCard({ ...item, category: group.category })).join("")}
      </div>
    </section>
  `).join("");
}

function galleryCard(item) {
  return `
    <figure class="gallery-card reveal">
      <img src="${item.src}" alt="${item.title}">
      <figcaption>
        <strong>${item.title}</strong>
        <span>${item.text}</span>
      </figcaption>
    </figure>
  `;
}

function renderGalleryPreview() {
  const target = document.querySelector("[data-gallery-preview]");
  if (!target) return;
  target.innerHTML = content.gallery.slice(0, 3).map(galleryCard).join("");
}

function renderGalleryPage() {
  const target = document.querySelector("[data-gallery-grid]");
  if (!target) return;
  setText("[data-gallery-page-eyebrow]", content.galleryPage.eyebrow);
  setText("[data-gallery-page-heading]", content.galleryPage.heading);
  setText("[data-gallery-page-text]", content.galleryPage.text);
  target.innerHTML = content.gallery.map(galleryCard).join("");
}

function renderContactPage() {
  if (!document.querySelector("[data-contact-page]")) return;
  setText("[data-contact-eyebrow]", content.contactPage.eyebrow);
  setText("[data-contact-heading]", content.contactPage.heading);
  setText("[data-contact-text]", content.contactPage.text);
}

function revealOnScroll() {
  const items = document.querySelectorAll(".reveal");
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.14 });

  items.forEach((item) => observer.observe(item));
}

function parallaxHero() {
  const hero = document.querySelector("[data-home-hero]");
  if (!hero || matchMedia("(max-width: 760px)").matches) return;
  window.addEventListener("scroll", () => {
    const offset = Math.min(window.scrollY * 0.16, 80);
    hero.style.setProperty("--hero-shift", `${offset}px`);
  }, { passive: true });
}

document.addEventListener("DOMContentLoaded", () => {
  buildHeader();
  populateSharedText();
  pageHero();
  homeSections();
  renderFeaturedMenu();
  renderFullMenu();
  renderGalleryPreview();
  renderGalleryPage();
  renderContactPage();
  revealOnScroll();
  parallaxHero();
});
