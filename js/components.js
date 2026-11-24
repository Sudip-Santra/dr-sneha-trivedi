/* =====================================================================
   Shared site components: <site-header> and <site-footer>
   ---------------------------------------------------------------------
   Usage on any page (root-relative paths, e.g. about/index.html):

     <head>
       <link rel="stylesheet" href="/css/style.css">
       <script src="/js/components.js"></script>  <!-- NOT deferred -->
     </head>
     <body data-page="home">                      <!-- "home" only on index.html -->
       <site-header></site-header>
       <main id="top"> ... </main>
       <site-footer></site-footer>
       <script src="/js/main.js" defer></script>
     </body>

   On index.html, section links are plain "#faq"; on every other page
   they become "/#faq" so they jump back to the home page.
   Edit clinic details, nav items and legal links in the CONFIG below -
   every page picks up the change.
   ===================================================================== */
(function () {
  document.documentElement.classList.add("js");

  // Clean URLs: show "/about/" instead of "/about/index.html" (and "/"
  // instead of "/index.html"). Netlify has no .htaccess, and a server-side
  // 301 for this can loop, so the address bar is tidied here instead.
  if (/\/index\.html$/.test(location.pathname)) {
    history.replaceState(
      null,
      "",
      location.pathname.replace(/index\.html$/, "") + location.search + location.hash,
    );
  }

  const CONFIG = {
    name: "Dr. Sneha Trivedi",
    tagline: "Obs &amp; Gyn Speciality Clinic",
    mobile: { label: "+91 95886 94466", tel: "+919588694466" },
    landline: { label: "020 2444 4007", tel: "02024444007" },
    email: "drsnehatrivediclinic@gmail.com",
    // opens Gmail compose in a new tab instead of the device mail app
    gmail:
      "https://mail.google.com/mail/?view=cm&fs=1&to=drsnehatrivediclinic%40gmail.com",
    hours: "Mon – Sat · 10 AM – 2 PM · 5 PM – 9 PM",
    areaShort: "Tilak Road, Pune 411002",
    address: "Hirabaug Business Center, 224, Tilak Road, Pune 411002",
    nav: [
      ["About", "/about/"],
      ["Specialities", "#specialities"],
      ["Services", "#services"],
      ["Reviews", "#stories"],
      ["FAQ", "#faq"],
    ],
    specialities: [
      "High-risk pregnancy",
      "Laparoscopy &amp; hysteroscopy",
      "Hysterectomy",
      "Infertility",
      "PCOS &amp; menopause",
    ],
    // Legal pages: replace # with the real page URLs (e.g. "privacy-policy.html")
    legal: [
      ["Privacy Policy", "#"],
      ["Terms of Use", "#"],
      ["Medical Disclaimer", "#"],
      ["Cookie Policy", "#"],
    ],
    socials: [
      [
        "Instagram",
        "https://www.instagram.com/dr.snehatrivedi/",
        "0 0 448 512",
        "M224.1 141c-63.6 0-114.9 51.3-114.9 114.9s51.3 114.9 114.9 114.9S339 319.5 339 255.9 287.7 141 224.1 141zm0 189.6c-41.1 0-74.7-33.5-74.7-74.7s33.5-74.7 74.7-74.7 74.7 33.5 74.7 74.7-33.6 74.7-74.7 74.7zm146.4-194.3c0 14.9-12 26.8-26.8 26.8-14.9 0-26.8-12-26.8-26.8s12-26.8 26.8-26.8 26.8 12 26.8 26.8zm76.1 27.2c-1.7-35.9-9.9-67.7-36.2-93.9-26.2-26.2-58-34.4-93.9-36.2-37-2.1-147.9-2.1-184.9 0-35.8 1.7-67.6 9.9-93.9 36.1s-34.4 58-36.2 93.9c-2.1 37-2.1 147.9 0 184.9 1.7 35.9 9.9 67.7 36.2 93.9s58 34.4 93.9 36.2c37 2.1 147.9 2.1 184.9 0 35.9-1.7 67.7-9.9 93.9-36.2 26.2-26.2 34.4-58 36.2-93.9 2.1-37 2.1-147.8 0-184.8zM398.8 388c-7.8 19.6-22.9 34.7-42.6 42.6-29.5 11.7-99.5 9-132.1 9s-102.7 2.6-132.1-9c-19.6-7.8-34.7-22.9-42.6-42.6-11.7-29.5-9-99.5-9-132.1s-2.6-102.7 9-132.1c7.8-19.6 22.9-34.7 42.6-42.6 29.5-11.7 99.5-9 132.1-9s102.7-2.6 132.1 9c19.6 7.8 34.7 22.9 42.6 42.6 11.7 29.5 9 99.5 9 132.1s2.7 102.7-9 132.1z",
      ],
      [
        "Facebook",
        "https://www.facebook.com/drsnehatrivedi",
        "0 0 320 512",
        "M80 299.3V512H196V299.3h86.5l18-97.8H196V166.9c0-51.7 20.3-71.5 72.7-71.5c16.3 0 29.4 .4 37 1.2V7.9C291.4 4 256.4 0 236.2 0C129.3 0 80 50.5 80 159.4v42.1H14v97.8H80z",
      ],
      [
        "YouTube",
        "https://www.youtube.com/@drsnehatrivediclinic",
        "0 0 576 512",
        "M549.655 124.083c-6.281-23.65-24.787-42.276-48.284-48.597C458.781 64 288 64 288 64S117.22 64 74.629 75.486c-23.497 6.322-42.003 24.947-48.284 48.597-11.412 42.867-11.412 132.305-11.412 132.305s0 89.438 11.412 132.305c6.281 23.65 24.787 41.5 48.284 47.821C117.22 448 288 448 288 448s170.78 0 213.371-11.486c23.497-6.321 42.003-24.171 48.284-47.821 11.412-42.867 11.412-132.305 11.412-132.305s0-89.438-11.412-132.305zm-317.51 213.508V175.185l142.739 81.205-142.739 81.201z",
      ],
      [
        "LinkedIn",
        "https://in.linkedin.com/in/bestobstetriciangynecologistpunedrsnehatrivedi",
        "0 0 448 512",
        "M100.28 448H7.4V148.9h92.88zM53.79 108.1C24.09 108.1 0 83.5 0 53.8a53.79 53.79 0 0 1 107.58 0c0 29.7-24.1 54.3-53.79 54.3zM447.9 448h-92.68V302.4c0-34.7-.7-79.2-48.29-79.2-48.29 0-55.69 37.7-55.69 76.7V448h-92.78V148.9h89.08v40.8h1.3c12.4-23.5 42.69-48.3 87.88-48.3 94 0 111.28 61.9 111.28 142.3V448z",
      ],
    ],
  };

  // "#faq" on the home page, "/#faq" everywhere else
  const isHome = () => document.body && document.body.dataset.page === "home";
  const href = (h) => (h.startsWith("#") && !isHome() ? "/" + h : h);
  // marks the nav link for the current page ("/about/")
  const cur = (h) =>
    !h.startsWith("#") && location.pathname === h ? ' aria-current="page"' : "";
  const navLinks = () =>
    CONFIG.nav.map(([t, h]) => `<a href="${href(h)}"${cur(h)}>${t}</a>`).join("");

  class SiteHeader extends HTMLElement {
    connectedCallback() {
      if (this.dataset.ready) return;
      this.dataset.ready = "1";
      const C = CONFIG;
      this.innerHTML = `
<div class="topbar">
  <div class="container">
    <div class="group l">
      <a href="tel:${C.mobile.tel}"><svg class="ico" viewBox="0 0 24 24" aria-hidden="true"><path d="M13.832 16.568a1 1 0 0 0 1.213-.303l.355-.465A2 2 0 0 1 17 15h3a2 2 0 0 1 2 2v3a2 2 0 0 1-2 2A18 18 0 0 1 2 4a2 2 0 0 1 2-2h3a2 2 0 0 1 2 2v3a2 2 0 0 1-.8 1.6l-.468.351a1 1 0 0 0-.292 1.233 14 14 0 0 0 6.392 6.384"/></svg>${C.mobile.label}</a>
      <a href="tel:${C.landline.tel}" class="tb-hide-sm">${C.landline.label}</a>
    </div>
    <div class="group r">
      <span class="tb-hide-md"><i class="dot"></i>${C.hours}</span>
      <span class="tb-show-md"><i class="dot"></i>Open Mon – Sat</span>
      <span class="tb-hide-md"><svg class="ico" viewBox="0 0 24 24" aria-hidden="true"><path d="M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0"/><circle cx="12" cy="10" r="3"/></svg>${C.areaShort}</span>
    </div>
  </div>
</div>
<header class="nav" id="nav">
  <div class="container">
    <nav class="nav-links" aria-label="Primary">${navLinks()}</nav>
    <a href="${isHome() ? "#top" : "/"}" class="logo" aria-label="${C.name} ${C.tagline} - home"><img src="/images/logo-mark.png" alt="" width="105" height="72"><span class="logo-text">${C.name}<small>${C.tagline}</small></span></a>
    <div class="nav-right">
      <a href="tel:${C.mobile.tel}" class="btn btn-line btn-sm">Call Clinic</a>
      <a href="${href("#contact")}" class="btn btn-dark btn-sm">Book Appointment</a>
      <button class="menu-toggle" aria-label="Open menu" aria-expanded="false" aria-controls="mobileMenu"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 5h16"/><path d="M4 12h16"/><path d="M4 19h16"/></svg></button>
    </div>
  </div>
</header>
<div class="drawer-backdrop" data-close></div>
<aside class="drawer" id="mobileMenu" aria-label="Menu" inert>
  <div class="drawer-head">
    <a href="${isHome() ? "#top" : "/"}" class="logo drawer-logo" aria-label="${C.name} - home"><img src="/images/logo-mark.png" alt="" width="105" height="72"><span class="logo-text">${C.name}<small>${C.tagline}</small></span></a>
    <button class="drawer-close" aria-label="Close menu" data-close><svg class="ico" viewBox="0 0 24 24" aria-hidden="true"><path d="M18 6 6 18"/><path d="m6 6 12 12"/></svg></button>
  </div>
  <nav class="drawer-links" aria-label="Mobile">
    ${C.nav.map(([t, h], i) => `<a href="${href(h)}"${cur(h)} style="--i:${i}"><span>${t}</span><svg class="ico" viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12h14"/><path d="m12 5 7 7-7 7"/></svg></a>`).join("")}
  </nav>
  <div class="drawer-foot">
    <ul class="drawer-info">
      <li><svg class="ico" viewBox="0 0 24 24" aria-hidden="true"><path d="M13.832 16.568a1 1 0 0 0 1.213-.303l.355-.465A2 2 0 0 1 17 15h3a2 2 0 0 1 2 2v3a2 2 0 0 1-2 2A18 18 0 0 1 2 4a2 2 0 0 1 2-2h3a2 2 0 0 1 2 2v3a2 2 0 0 1-.8 1.6l-.468.351a1 1 0 0 0-.292 1.233 14 14 0 0 0 6.392 6.384"/></svg><a href="tel:${C.mobile.tel}">${C.mobile.label}</a></li>
      <li><svg class="ico" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="10"/><path d="M12 6v6l4 2"/></svg><span>${C.hours}</span></li>
      <li><svg class="ico" viewBox="0 0 24 24" aria-hidden="true"><path d="M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0"/><circle cx="12" cy="10" r="3"/></svg><span>${C.address}</span></li>
      <li><svg class="ico" viewBox="0 0 24 24" aria-hidden="true"><rect width="20" height="16" x="2" y="4" rx="2"/><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/></svg><a href="${C.gmail}" target="_blank" rel="noopener">${C.email}</a></li>
    </ul>
  </div>
</aside>`;

      // Mobile drawer (slides in from the right)
      const toggle = this.querySelector(".menu-toggle");
      const drawer = this.querySelector(".drawer");
      const root = document.documentElement;
      const isOpen = () => root.classList.contains("menu-open");
      const set = (open) => {
        root.classList.toggle("menu-open", open);
        toggle.setAttribute("aria-expanded", open);
        drawer.inert = !open;
        if (open)
          setTimeout(() => this.querySelector(".drawer-close").focus({ preventScroll: true }), 60);
      };
      toggle.addEventListener("click", () => set(true));
      this.querySelectorAll("[data-close], .drawer a").forEach((el) =>
        el.addEventListener("click", () => {
          const wasOpen = isOpen();
          set(false);
          if (wasOpen && el.matches("[data-close]")) toggle.focus({ preventScroll: true });
        }),
      );
      document.addEventListener("keydown", (e) => {
        if (e.key === "Escape" && isOpen()) {
          set(false);
          toggle.focus();
        }
      });
      // close if the screen grows past the mobile breakpoint
      matchMedia("(min-width: 901px)").addEventListener("change", (e) => e.matches && set(false));
    }
  }

  class SiteFooter extends HTMLElement {
    connectedCallback() {
      if (this.dataset.ready) return;
      this.dataset.ready = "1";
      const C = CONFIG;
      const socials = C.socials
        .map(
          ([label, url, vb, d]) =>
            `<a href="${url}" target="_blank" rel="noopener" aria-label="${label}"><svg viewBox="${vb}" aria-hidden="true" class="brand-icon"><path d="${d}"/></svg></a>`,
        )
        .join("");
      this.innerHTML = `
<footer class="footer">
  <div class="container">
    <div class="footer-cta">
      <h2>Your health deserves a doctor<br><span class="soft">who truly listens.</span></h2>
      <div class="btns">
        <a href="${href("#contact")}" class="btn btn-white">Book Appointment</a>
        <a href="tel:${C.mobile.tel}" class="btn btn-ghost-light">${C.mobile.label}</a>
      </div>
    </div>

    <div class="footer-cols">
      <div class="footer-col">
        <h4>${C.name}</h4>
        <p>Obs &amp; Gynae Consultant · Laparoscopic Surgeon · Hysterectomy · Infertility &amp; High-Risk Pregnancy Specialist.</p>
        <div class="socials">${socials}</div>
      </div>
      <div class="footer-col">
        <h4>Clinic</h4>
        <ul>${C.nav.map(([t, h]) => `<li><a href="${href(h)}">${t}</a></li>`).join("")}</ul>
      </div>
      <div class="footer-col">
        <h4>Specialities</h4>
        <ul>${C.specialities.map((s) => `<li>${s}</li>`).join("")}</ul>
      </div>
      <div class="footer-col">
        <h4>Contact</h4>
        <ul>
          <li>${C.address}</li>
          <li><a href="tel:${C.mobile.tel}">${C.mobile.label}</a></li>
          <li><a href="tel:${C.landline.tel}">${C.landline.label}</a></li>
          <li><a href="${C.gmail}" target="_blank" rel="noopener">${C.email}</a></li>
        </ul>
      </div>
    </div>

    <div class="footer-bottom">
      <div class="copyright">
        <p>© ${new Date().getFullYear()} ${C.name} Ob-Gyn Speciality Clinic, Pune.</p>
        <p>The information on this website is for general informational purposes only and does not constitute medical advice.</p>
      </div>
      <nav class="legal" aria-label="Legal">${C.legal.map(([t, h]) => `<a href="${h}">${t}</a>`).join("")}</nav>
    </div>
  </div>
</footer>`;
    }
  }

  customElements.define("site-header", SiteHeader);
  customElements.define("site-footer", SiteFooter);
})();
