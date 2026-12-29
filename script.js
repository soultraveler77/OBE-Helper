
const menuButton = document.querySelector(".menu-toggle");
const nav = document.querySelector(".nav");

menuButton.addEventListener("click", () => {
const open = nav.classList.toggle("open");
menuButton.setAttribute("aria-expanded", String(open));
});

nav.querySelectorAll("a").forEach(link => {
link.addEventListener("click", () => {
nav.classList.remove("open");
menuButton.setAttribute("aria-expanded", "false");
});
});

document.getElementById("year").textContent =
new Date().getFullYear();

document.getElementById("booking-form").addEventListener("submit", event => {
event.preventDefault();

const form = new FormData(event.currentTarget);

const fields = [
["Full name", form.get("name")],
["Email address", form.get("email")],
["Previous OBE experience", form.get("experienced")],
["Experience description", form.get("experience") || "Not provided"],
["Main goal", form.get("goal")],
["Preferred dates", form.get("dates") || "Not provided"],
["Preferred times", form.get("times") || "Not provided"],
["Time zone", form.get("timezone")],
["Current challenges", form.get("challenges") || "Not provided"],
["Anything else", form.get("extra") || "Not provided"]
];

const body = fields
.map(([label, value]) => `${label}: ${value}`)
.join("\n\n");

const subject = encodeURIComponent(
"One-on-One OBE Support Inquiry"
);

const mailBody = encodeURIComponent(
`Hi Corey,

I would like to inquire about a one-on-one OBE support session.

${body}

Thank you.`
);

document.getElementById("form-status").textContent =
"Your email app should open with your inquiry prepared. Review it and press Send.";

window.location.href =
`mailto:Soltraveler77@gmail.com?subject=${subject}&body=${mailBody}`;
});
