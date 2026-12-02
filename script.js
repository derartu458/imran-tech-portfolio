
// Replace with an email address you control.
const BUSINESS_EMAIL = "mustafalislam@gmail.com";

const menuToggle = document.getElementById("menuToggle");
const nav = document.getElementById("nav");

menuToggle.addEventListener("click", () => {
  const isOpen = nav.classList.toggle("open");

  menuToggle.setAttribute(
    "aria-expanded",
    String(isOpen)
  );

  menuToggle.setAttribute(
    "aria-label",
    isOpen ? "Close navigation" : "Open navigation"
  );
});

nav.querySelectorAll("a").forEach(link => {
  link.addEventListener("click", () => {
    nav.classList.remove("open");
    menuToggle.setAttribute("aria-expanded", "false");
  });
});

document.getElementById("year").textContent =
  new Date().getFullYear();

document.getElementById("contactForm").addEventListener(
  "submit",
  event => {
    event.preventDefault();

    const form = new FormData(event.currentTarget);

    const subject = encodeURIComponent(
      `Project enquiry — ${form.get("service")}`
    );

    const body = encodeURIComponent(
`Name / organization: ${form.get("name")}
Reply email: ${form.get("email")}
Service: ${form.get("service")}

Project details:
${form.get("details")}`
    );

    if (BUSINESS_EMAIL === "mustafalislam@gmail.com") {
      document.getElementById("formNote").textContent =
        "Please configure your business email in script.js first.";
      return;
    }

    window.location.href =
      `mailto:${BUSINESS_EMAIL}?subject=${subject}&body=${body}`;
  }
);
