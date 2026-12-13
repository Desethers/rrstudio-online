import "./category.js";
import "./software-preview.js";
import { softwareEvent } from "./software-events.js";

const page = document.querySelector("[data-software]");
const id = page.dataset.software;
const picker = page.querySelector(".demo-picker");
const choices = picker.querySelectorAll("button");
const results = JSON.parse(picker.dataset.results);
const scene = page.querySelector(".product-scene");
const select = selector => scene.querySelector(selector);
const image = file => "/mockups/gmail/painting-" + file + ".jpg";

const demos = {
  inventory(index) {
    scene.querySelectorAll(".ps-gr__pills span").forEach((el, i) => el.classList.toggle("is-on", index === i));
  },
  crm(index) {
    scene.querySelectorAll(".history-entry").forEach((el, i) => el.classList.toggle("is-selected", index === i));
  },
  assistant(index) {
    select(".ps-gos__avatar").textContent = ["MB", "AM", "LP"][index];
    select(".ps-gos__text b").textContent = results[index];
    select(".ps-gos__work em").textContent = ["Evening Field", "High Tide", "Blue Hour"][index];
    select(".ps-gos__img img").src = image(["01", "08", "05"][index]);
  },
  mail(index) {
    const [caption, dimensions] = results[index].split(" · ");
    select(".ps-compose-artwork img").src = image(["05", "08", "01"][index]);
    select(".ps-compose-caption em").textContent = caption;
    select(".ps-compose-medium").lastChild.textContent = dimensions;
  },
};

function show(index) {
  demos[id](index);
  choices.forEach((button, i) => button.setAttribute("aria-pressed", index === i));
  picker.querySelector('[role="status"]').textContent = results[index];
}

if (demos[id]) {
  show(0);
  picker.hidden = false;
  choices.forEach((button, i) => button.addEventListener("click", () => {
    show(i);
    softwareEvent("preview", id, { choice: i });
  }));
}

softwareEvent("view", id);
page.querySelectorAll("[data-inquiry]").forEach(link => {
  link.addEventListener("click", () => softwareEvent("inquiry_start", id, { intent: link.dataset.inquiry }));
});
