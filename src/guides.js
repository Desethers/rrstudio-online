import "./category.js";
import "./styles/guides.css";
import { cost, estimate } from "./catalogue.js";

const lang = document.documentElement.lang;
const calculator = document.querySelector(".guide-estimate");
if (calculator) {
  const submit = calculator.querySelector("button");
  const update = () => {
    const ids = [...calculator.querySelectorAll("input:checked")].map(input => input.value);
    submit.disabled = !ids.length;
    const { total, from } = estimate(ids, lang);
    calculator.querySelector("output").value = cost({ price: total, from }, lang);
  };
  calculator.disabled = false;
  submit.hidden = false;
  update();
  calculator.addEventListener("change", update);
  window.addEventListener("pageshow", update);
}

const promptBox = document.querySelector(".guide-prompt");
if (promptBox && navigator.clipboard) {
  const button = promptBox.querySelector("button");
  const status = promptBox.querySelector('[role="status"]');
  button.hidden = false;
  button.addEventListener("click", async () => {
    const text = promptBox.querySelector("p");
    try {
      await navigator.clipboard.writeText(text.textContent);
      status.textContent = lang === "fr" ? "Consigne copiée" : "Prompt copied";
    } catch {
      const range = document.createRange();
      range.selectNodeContents(text);
      const selection = window.getSelection();
      selection.removeAllRanges();
      selection.addRange(range);
      status.textContent = lang === "fr" ? "Copiez le texte sélectionné." : "Copy the selected text.";
    }
  });
}
