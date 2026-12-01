/* ---------- Demo popup ----------
   On a real client's site, use tel: and WhatsApp links instead, e.g.
   <a href="tel:+27XXXXXXXXX"> and https://wa.me/27XXXXXXXXX
*/
const dialog = document.getElementById("demo-dialog");
const demoText = document.getElementById("demo-text");
const defaultText = demoText ? demoText.textContent : "";

function showDemo(message) {
  if (!dialog || typeof dialog.showModal !== "function") return;
  demoText.textContent = message || defaultText;
  dialog.showModal();
}

document.querySelectorAll("[data-contact]").forEach((el) => {
  el.addEventListener("click", (e) => {
    e.preventDefault();
    showDemo();
  });
});
if (dialog) {
  dialog.querySelector("[data-close]").addEventListener("click", () => dialog.close());
  dialog.addEventListener("click", (e) => {
    if (e.target === dialog) dialog.close();
  });
}

/* ---------- Quote form: friendly checks when you leave each field ---------- */
(function setUpForm() {
  const form = document.getElementById("quote-form");
  if (!form) return;

  const rules = {
    name: (v) => (v.trim().length >= 2 ? "" : "Please enter your name."),
    phone: (v) => {
      const digits = v.replace(/\D/g, "");
      if (!digits) return "Please enter a phone number so we can reach you.";
      return digits.length >= 10 ? "" : "That number looks too short. Please check it.";
    },
    suburb: (v) => (v.trim() ? "" : "Please tell us your suburb."),
    service: (v) => (v ? "" : "Please choose a service."),
  };

  const check = (field) => {
    const rule = rules[field.name];
    if (!rule) return true;
    const message = rule(field.value);
    const error = document.getElementById(`${field.name}-error`);
    field.setAttribute("aria-invalid", message ? "true" : "false");
    if (error) error.textContent = message;
    return !message;
  };

  Object.keys(rules).forEach((name) => {
    const field = form.elements[name];
    field.addEventListener("blur", () => check(field));
    field.addEventListener("input", () => {
      if (field.getAttribute("aria-invalid") === "true") check(field);
    });
  });

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const fields = Object.keys(rules).map((n) => form.elements[n]);
    const results = fields.map(check);
    const firstBad = fields[results.indexOf(false)];
    if (firstBad) {
      firstBad.focus();
      return;
    }
    form.reset();
    showDemo(
      "On a real plumber's website, this form sends the request straight to the business by email or WhatsApp. On this demo, nothing was sent."
    );
  });
})();

/* ---------- Mobile menu ---------- */
(function setUpMenu() {
  const toggle = document.querySelector(".nav-toggle");
  const nav = document.getElementById("site-nav");
  if (!toggle || !nav) return;
  const setOpen = (open) => {
    nav.classList.toggle("is-open", open);
    toggle.setAttribute("aria-expanded", String(open));
    toggle.setAttribute("aria-label", open ? "Close menu" : "Open menu");
  };
  toggle.addEventListener("click", () => setOpen(!nav.classList.contains("is-open")));
  nav.querySelectorAll("a").forEach((a) => a.addEventListener("click", () => setOpen(false)));
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") setOpen(false);
  });
})();

/* ---------- Gentle fade-in as you scroll ---------- */
(function setUpReveal() {
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (reduceMotion || !("IntersectionObserver" in window)) return;
  document.documentElement.classList.add("js");
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    },
    { rootMargin: "0px 0px -8% 0px" }
  );
  document.querySelectorAll(".reveal").forEach((el) => observer.observe(el));
})();

/* ---------- Sticky phone bar: show after the hero, hide at the form ---------- */
(function setUpStickyBar() {
  const bar = document.querySelector(".mobile-bar");
  const hero = document.querySelector(".hero");
  const quote = document.getElementById("quote");
  if (!bar || !hero || !("IntersectionObserver" in window)) {
    if (bar) bar.classList.add("is-shown");
    return;
  }
  let heroVisible = true;
  let quoteVisible = false;
  const update = () => bar.classList.toggle("is-shown", !heroVisible && !quoteVisible);
  new IntersectionObserver(([e]) => { heroVisible = e.isIntersecting; update(); }).observe(hero);
  if (quote) new IntersectionObserver(([e]) => { quoteVisible = e.isIntersecting; update(); }, { threshold: 0.25 }).observe(quote);
})();

/* ---------- Footer year ---------- */
document.getElementById("year").textContent = new Date().getFullYear();
