/* =====================================================================
   Dr. Amol D. Dumne - page scripts
   Shared behaviour (scroll reveal) + the appointment form widgets.
   Header/footer behaviour lives in js/components.js.
   ===================================================================== */
document.documentElement.classList.add("js");

// Scroll reveal
const io = new IntersectionObserver(
  (entries) =>
    entries.forEach((e) => {
      if (e.isIntersecting) {
        e.target.classList.add("in");
        io.unobserve(e.target);
      }
    }),
  { threshold: 0.1, rootMargin: "0px 0px -40px 0px" },
);
document.querySelectorAll(".reveal").forEach((el) => io.observe(el));

// ---- FAQ: smooth expand / collapse ----
document.querySelectorAll(".faq-list details").forEach((d) => {
  const summary = d.querySelector("summary");
  const body = d.querySelector(".faq-a");
  if (!body) return;
  const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const opts = {
    duration: reduce ? 0 : 380,
    easing: "cubic-bezier(.65,0,.35,1)",
  };
  let anim = null;
  d.classList.toggle("is-open", d.open);

  summary.addEventListener("click", (e) => {
    e.preventDefault();
    const from = body.getBoundingClientRect().height; // current (mid-animation) height
    if (anim) anim.cancel();
    const opening = !d.classList.contains("is-open");
    d.classList.toggle("is-open", opening);
    if (opening) d.open = true;
    const to = opening ? body.scrollHeight : 0;
    anim = body.animate(
      [
        { height: from + "px", opacity: opening ? 0 : 1 },
        { height: to + "px", opacity: opening ? 1 : 0 },
      ],
      opts,
    );
    anim.onfinish = () => {
      anim = null;
      if (!opening) d.open = false;
    };
  });
});

// ---- Appointment form (only on pages that have it) ----
(function () {
  const form = document.getElementById("apptForm");
  if (!form) return;

  // Shared: close popovers on outside click / Escape
  const popovers = [];
  document.addEventListener("click", (e) =>
    popovers.forEach((p) => {
      if (!p.root.contains(e.target)) p.close();
    }),
  );
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") popovers.forEach((p) => p.close(true));
  });

  // ---- Custom dropdown ----
  (function () {
    const root = document.getElementById("reasonDD");
    const trigger = root.querySelector(".dd-trigger");
    const menu = root.querySelector(".dd-menu");
    const items = [...menu.querySelectorAll("li")];
    const hidden = root.querySelector("input[type=hidden]");
    const label = document.getElementById("reasonValue");
    const otherField = document.getElementById("otherField");
    let active = 0;

    const setActive = (i) => {
      active = (i + items.length) % items.length;
      items.forEach((li, n) => li.classList.toggle("is-active", n === active));
      items[active].scrollIntoView({ block: "nearest" });
    };
    const open = () => {
      popovers.forEach((p) => p !== api && p.close());
      menu.hidden = false;
      trigger.setAttribute("aria-expanded", "true");
      setActive(
        items.findIndex((li) => li.getAttribute("aria-selected") === "true"),
      );
      menu.focus();
    };
    const close = (refocus) => {
      if (menu.hidden) return;
      menu.hidden = true;
      trigger.setAttribute("aria-expanded", "false");
      if (refocus) trigger.focus();
    };
    const choose = (i) => {
      items.forEach((li, n) => li.setAttribute("aria-selected", n === i));
      const val = items[i].textContent.trim();
      hidden.value = val;
      label.textContent = val;
      const isOther = items[i].hasAttribute("data-other");
      otherField.hidden = !isOther;
      close(true);
      if (isOther) document.getElementById("fOther").focus();
    };
    const api = { root, close };
    popovers.push(api);

    trigger.addEventListener("click", () => (menu.hidden ? open() : close()));
    trigger.addEventListener("keydown", (e) => {
      if (["ArrowDown", "ArrowUp"].includes(e.key)) {
        e.preventDefault();
        open();
      }
    });
    items.forEach((li, i) => {
      li.addEventListener("click", () => choose(i));
      li.addEventListener("mousemove", () => setActive(i));
    });
    menu.addEventListener("keydown", (e) => {
      if (e.key === "ArrowDown") {
        e.preventDefault();
        setActive(active + 1);
      } else if (e.key === "ArrowUp") {
        e.preventDefault();
        setActive(active - 1);
      } else if (e.key === "Home") {
        e.preventDefault();
        setActive(0);
      } else if (e.key === "End") {
        e.preventDefault();
        setActive(items.length - 1);
      } else if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        choose(active);
      } else if (e.key === "Tab") close();
    });
  })();

  // ---- Custom date picker ----
  (function () {
    const root = document.getElementById("datePicker");
    const trigger = root.querySelector(".dd-trigger");
    const panel = root.querySelector(".dp-panel");
    const grid = root.querySelector(".dp-grid");
    const title = root.querySelector(".dp-title");
    const prev = root.querySelector('[data-step="-1"]');
    const hidden = root.querySelector("input[type=hidden]");
    const label = document.getElementById("dateValue");
    const MONTHS = [
      "January",
      "February",
      "March",
      "April",
      "May",
      "June",
      "July",
      "August",
      "September",
      "October",
      "November",
      "December",
    ];
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    let view = new Date(today.getFullYear(), today.getMonth(), 1);
    let selected = null;

    const iso = (d) =>
      `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
    const pretty = (d) =>
      d.toLocaleDateString("en-IN", {
        weekday: "short",
        day: "numeric",
        month: "short",
        year: "numeric",
      });
    const isOff = (d) => d < today || d.getDay() === 0; // past days + Sundays

    function render(focusDate) {
      title.textContent = `${MONTHS[view.getMonth()]} ${view.getFullYear()}`;
      prev.disabled =
        view <= new Date(today.getFullYear(), today.getMonth(), 1);
      grid.innerHTML = "";
      const offset = (view.getDay() + 6) % 7; // Monday-first
      for (let i = 0; i < offset; i++)
        grid.appendChild(document.createElement("span"));
      const days = new Date(
        view.getFullYear(),
        view.getMonth() + 1,
        0,
      ).getDate();
      for (let n = 1; n <= days; n++) {
        const d = new Date(view.getFullYear(), view.getMonth(), n);
        const b = document.createElement("button");
        b.type = "button";
        b.className = "dp-day";
        b.textContent = n;
        b.dataset.date = iso(d);
        b.setAttribute("aria-label", pretty(d));
        if (d.getDay() === 0) b.classList.add("is-sun");
        if (+d === +today) b.classList.add("is-today");
        if (selected && +d === +selected) {
          b.classList.add("is-selected");
          b.setAttribute("aria-pressed", "true");
        }
        b.disabled = isOff(d);
        b.tabIndex = -1;
        b.addEventListener("click", () => pick(d));
        grid.appendChild(b);
      }
      const target =
        (focusDate &&
          grid.querySelector(
            `[data-date="${iso(focusDate)}"]:not(:disabled)`,
          )) ||
        grid.querySelector(".is-selected") ||
        grid.querySelector(".dp-day:not(:disabled)");
      if (target) {
        target.tabIndex = 0;
        if (focusDate !== undefined) target.focus();
      }
    }
    function pick(d) {
      selected = d;
      hidden.value = iso(d);
      label.textContent = pretty(d);
      label.classList.remove("is-placeholder");
      close(true);
    }
    const open = () => {
      popovers.forEach((p) => p !== api && p.close());
      if (selected)
        view = new Date(selected.getFullYear(), selected.getMonth(), 1);
      panel.hidden = false;
      trigger.setAttribute("aria-expanded", "true");
      render(selected || today);
    };
    const close = (refocus) => {
      if (panel.hidden) return;
      panel.hidden = true;
      trigger.setAttribute("aria-expanded", "false");
      if (refocus) trigger.focus();
    };
    const api = { root, close };
    popovers.push(api);

    trigger.addEventListener("click", () => (panel.hidden ? open() : close()));
    root.querySelectorAll(".dp-nav").forEach((btn) =>
      btn.addEventListener("click", () => {
        view = new Date(
          view.getFullYear(),
          view.getMonth() + +btn.dataset.step,
          1,
        );
        render();
      }),
    );
    root.querySelector(".dp-clear").addEventListener("click", () => {
      selected = null;
      hidden.value = "";
      label.textContent = "Select a date";
      label.classList.add("is-placeholder");
      close(true);
    });
    // Arrow-key navigation inside the grid
    grid.addEventListener("keydown", (e) => {
      const cur =
        document.activeElement.dataset && document.activeElement.dataset.date;
      if (!cur) return;
      const step = { ArrowLeft: -1, ArrowRight: 1, ArrowUp: -7, ArrowDown: 7 }[
        e.key
      ];
      if (!step) return;
      e.preventDefault();
      const [y, m, d] = cur.split("-").map(Number);
      const next = new Date(y, m - 1, d + step);
      if (next < today) return;
      if (next.getMonth() !== view.getMonth())
        view = new Date(next.getFullYear(), next.getMonth(), 1);
      render(next);
    });
  })();

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const f = form.elements;
    let ok = true;
    [f.fullname, f.phone].forEach((i) => {
      const bad = !i.value.trim();
      i.parentElement.classList.toggle("err", bad);
      if (bad) ok = false;
    });
    if (!ok) return;
    const msg = [
      "Hello, I'd like to request an appointment with Dr. Amol D. Dumne.",
      `Name: ${f.fullname.value.trim()}`,
      `Phone: ${f.phone.value.trim()}`,
      `Reason: ${f.reason.value === "Other" && f.other.value.trim() ? "Other - " + f.other.value.trim() : f.reason.value}`,
      f.date.value &&
        `Preferred date: ${document.getElementById("dateValue").textContent}`,
      f.message.value.trim() && `Message: ${f.message.value.trim()}`,
    ]
      .filter(Boolean)
      .join("\n");
    window.open(
      "https://wa.me/918788470962?text=" + encodeURIComponent(msg),
      "_blank",
      "noopener",
    );
  });
})();
