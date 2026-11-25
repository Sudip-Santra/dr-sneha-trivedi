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
    name: "Dr. Amol D. Dumne",
    tagline: "Dr. Dumne Skin Clinic",
    // Uttam Nagar clinic - also the appointment / WhatsApp number
    mobile: { label: "+91 87884 70962", tel: "+918788470962" },
    // Guruwar Peth clinic
    landline: { label: "+91 70200 29214", tel: "+917020029214" },
    hours: "Mon – Sat · 10:30 AM – 2 PM · 5 PM – 8:30 PM",
    areaShort: "Uttam Nagar &amp; Guruwar Peth, Pune",
    clinics: [
      {
        area: "Uttam Nagar",
        address:
          "Sainath Nagar Chowk, near Sirvi Bandhu Mithaiwale, Uttam Nagar, Pune 411022",
        hours: "Mon – Sat · 10:30 AM – 2:00 PM",
        phone: { label: "+91 87884 70962", tel: "+918788470962" },
        map: "https://maps.google.com/?q=103&ftid=0x3bc2ebaaf4ff5a45:0xe4aea44f3d16fd89",
      },
      {
        area: "Guruwar Peth",
        address:
          "City Apartment, Shop No. 5, opp. Bandiwan Maruti Temple, Guruwar Peth, Pune 411012",
        hours: "Mon – Sat · 5:00 PM – 8:30 PM",
        phone: { label: "+91 70200 29214", tel: "+917020029214" },
        map: "https://maps.google.com/?cid=4066533160412815306",
      },
    ],
    nav: [
      ["About", "/about/"],
      ["Specialities", "#specialities"],
      ["Treatments", "#services"],
      ["Reviews", "#stories"],
      ["FAQ", "#faq"],
    ],
    specialities: [
      "Acne &amp; acne scars",
      "Pigmentation &amp; melasma",
      "Hair fall &amp; hair transplant",
      "Laser skin treatment",
      "Skin rejuvenation &amp; fillers",
    ],
    // Legal pages: replace # with the real page URLs (e.g. "privacy-policy.html")
    legal: [
      ["Privacy Policy", "#"],
      ["Terms of Use", "#"],
      ["Medical Disclaimer", "#"],
      ["Cookie Policy", "#"],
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
    <a href="${isHome() ? "#top" : "/"}" class="logo" aria-label="${C.name} ${C.tagline} - home"><span class="logo-text">${C.name}<small>${C.tagline}</small></span></a>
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
    <a href="${isHome() ? "#top" : "/"}" class="logo drawer-logo" aria-label="${C.name} - home"><span class="logo-text">${C.name}<small>${C.tagline}</small></span></a>
    <button class="drawer-close" aria-label="Close menu" data-close><svg class="ico" viewBox="0 0 24 24" aria-hidden="true"><path d="M18 6 6 18"/><path d="m6 6 12 12"/></svg></button>
  </div>
  <nav class="drawer-links" aria-label="Mobile">
    ${C.nav.map(([t, h], i) => `<a href="${href(h)}"${cur(h)} style="--i:${i}"><span>${t}</span><svg class="ico" viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12h14"/><path d="m12 5 7 7-7 7"/></svg></a>`).join("")}
  </nav>
  <div class="drawer-foot">
    <ul class="drawer-info">
      <li><svg class="ico" viewBox="0 0 24 24" aria-hidden="true"><path d="M13.832 16.568a1 1 0 0 0 1.213-.303l.355-.465A2 2 0 0 1 17 15h3a2 2 0 0 1 2 2v3a2 2 0 0 1-2 2A18 18 0 0 1 2 4a2 2 0 0 1 2-2h3a2 2 0 0 1 2 2v3a2 2 0 0 1-.8 1.6l-.468.351a1 1 0 0 0-.292 1.233 14 14 0 0 0 6.392 6.384"/></svg><a href="tel:${C.mobile.tel}">${C.mobile.label}</a></li>
      <li><svg class="ico" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="10"/><path d="M12 6v6l4 2"/></svg><span>${C.hours}</span></li>
      ${C.clinics.map((c) => `<li><svg class="ico" viewBox="0 0 24 24" aria-hidden="true"><path d="M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0"/><circle cx="12" cy="10" r="3"/></svg><span><b>${c.area}:</b> ${c.address}</span></li>`).join("")}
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
      this.innerHTML = `
<footer class="footer">
  <div class="container">
    <div class="footer-cta">
      <h2>Healthy skin starts with<br><span class="soft">the right diagnosis.</span></h2>
      <div class="btns">
        <a href="${href("#contact")}" class="btn btn-white">Book Appointment</a>
        <a href="tel:${C.mobile.tel}" class="btn btn-ghost-light">${C.mobile.label}</a>
      </div>
    </div>

    <div class="footer-cols">
      <div class="footer-col">
        <h4>${C.name}</h4>
        <p>Skin, Hair &amp; Cosmetology Specialist · BAMS, SVD, MDEMS · 6+ years of experience treating skin and hair concerns in Pune.</p>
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
          ${C.clinics.map((c) => `<li><b>${c.area}</b><br>${c.address}<br><a href="tel:${c.phone.tel}">${c.phone.label}</a></li>`).join("")}
        </ul>
      </div>
    </div>

    <div class="footer-bottom">
      <div class="copyright">
        <p>© ${new Date().getFullYear()} Dr. Dumne Skin Clinic, Pune.</p>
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
