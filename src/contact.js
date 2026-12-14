import { selection, planText, planRoutes } from "../content/software/plans.mjs";
import { estimate, estimateText } from "./catalogue.js";
import { saveSelection } from "./selection.js";
// Contact page: the category page styles, plus the contact form. The request is posted
// to ACCESS_ENDPOINT (see endpoint.js); until it is set, the form opens a prefilled email.
import "./category.js";
import "./styles/category.css";
import { ACCESS_ENDPOINT } from "./endpoint.js";
import { liquidArtwork, hosted, productUrl } from "../content/software/catalogue.mjs";
import { softwareEvent } from "./software-events.js";

const form = document.querySelector("#contact-form");
if (form) {
  const done = document.querySelector("#contact-done");
  const error = document.querySelector("#contact-error");
  const submit = form.querySelector('button[type="submit"]');
  const lang = form.dataset.lang;
  const copy = JSON.parse(form.dataset.msgs);

  // "/contact/?interest=workshop" opens the form with that interest already ticked.
  const params = new URLSearchParams(location.search);
  if (params.get("product") === "mail") {
    location.replace(productUrl(liquidArtwork, lang));
  }
  const wanted = params.get("interest");
  const preset = wanted && form.querySelector(`input[name="interest"][data-key="${CSS.escape(wanted)}"]`);
  if (preset) preset.checked = true;

  const ids = params.get("tasks")?.split(",") || [];
  const quote = estimate(ids, lang);
  const hasQuote = quote.items.length > 0;
  const product = !hasQuote && hosted.find(item => item.id === params.get("product"));
  const intent = params.get("intent") === "price" ? "price" : "demo";
  const fr = lang === "fr";
  const request = intent === "price" ? (fr ? "Tarif" : "Pricing") : (fr ? "Démo" : "Demo");
  const plan = selection((params.get("plan") || "").split(","), params.get("period"));
  const hasPlan = !hasQuote && !product && plan.items.length > 0;
  if (hasPlan) {
    const title = fr ? "Votre devis logiciel" : "Your software quote";
    document.querySelector("h1").textContent = title;
    document.title = title + " — R.R Studio";
    document.querySelector(".cat-lead").textContent = fr
      ? "Laissez vos coordonnées pour recevoir un devis personnalisé par e-mail."
      : "Leave your details to receive a personalised quote by email.";
    const summary = document.createElement("div");
    summary.className = "contact-quote";
    const list = document.createElement("p");
    list.textContent = planText(plan, lang);
    const edit = document.createElement("a");
    edit.href = planRoutes[lang] + "?" + plan.query;
    edit.textContent = fr ? "Modifier ma sélection" : "Edit selection";
    summary.append(list, edit);
    const interests = form.querySelector(".access-tools");
    interests.hidden = true;
    interests.before(summary);
    form.message.required = false;
    form.message.closest("label").querySelector("span").textContent = fr ? "Votre besoin (facultatif)" : "Your needs (optional)";
    form.message.placeholder = fr ? "Quels outils utilisez-vous déjà ?" : "Which tools do you use today?";
    submit.textContent = fr ? "Demander mon devis" : "Request my quote";
    form.querySelector(".access-note").textContent = fr ? "Sans engagement." : "No commitment.";
    done.querySelector(".cat-lead").textContent = fr ? "Votre demande de devis a été envoyée." : "Your quote request has been sent.";
    for (const link of document.querySelectorAll("a[hreflang]")) link.search = plan.query;
  }
  if (product) {
    const price = intent === "price";
    const title = product.name + " · " + request;
    document.querySelector("h1").textContent = title;
    document.title = title + " — R.R Studio";
    document.querySelector(".cat-lead").textContent = price
      ? (fr ? "Laissez vos coordonnées pour recevoir le tarif de ce logiciel." : "Leave your details to get pricing for this product.")
      : (fr ? "Je vous écrirai pour convenir d’une démonstration de " + product.name + "." : "I’ll email you to arrange a demo of " + product.name + ".");
    form.querySelector(".access-tools").hidden = true;
    form.message.required = false;
    form.message.closest("label").querySelector("span").textContent = fr ? "Votre besoin (facultatif)" : "Your needs (optional)";
    form.message.placeholder = fr ? "Décrivez votre configuration actuelle" : "Tell us about your current setup";
    submit.textContent = price ? (fr ? "Recevoir le tarif" : "Request pricing") : (fr ? "Demander une démo" : "Request a demo");
    form.querySelector(".access-note").textContent = fr ? "Réponse par e-mail." : "I’ll reply by email.";
    done.querySelector(".cat-lead").textContent = fr ? "Votre demande pour " + product.name + " a bien été envoyée." : "Your request for " + product.name + " has been sent.";
    document.querySelector('.cat-note a[href^="mailto:"]').href = "mailto:studio@rrstudio.online?subject=" + encodeURIComponent(title);
    for (const alternate of document.querySelectorAll("a[hreflang]")) {
      alternate.href = alternate.pathname + "?product=" + product.id + "&intent=" + intent;
    }
  }
  if (hasQuote) {
    const text = estimateText(quote, lang);
    const summary = document.createElement("div");
    summary.className = "contact-quote";
    const list = document.createElement("p");
    list.textContent = text;
    const edit = document.createElement("a");
    edit.href = fr ? "/fr/#tasks" : "/#tasks";
    edit.textContent = fr ? "Modifier ma sélection" : "Edit selection";
    summary.append(list, edit);
    const interests = form.querySelector(".access-tools");
    interests.hidden = true;
    interests.before(summary);
    form.querySelector('[data-key="tasks"]').checked = true;
    form.message.required = false;
    form.message.placeholder = fr ? "Précisions ou échéance (facultatif)" : "Details or deadline (optional)";
    const mail = document.querySelector('.cat-note a[href^="mailto:"]');
    const subject = fr ? "Demande de devis" : "Estimate request";
    mail.href = `mailto:studio@rrstudio.online?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(text)}`;
    for (const alternate of document.querySelectorAll("a[hreflang]")) {
      alternate.href = alternate.pathname + location.search;
    }
    document.querySelector("h1").textContent = fr ? "Votre demande de devis" : "Your estimate request";
    document.querySelector(".cat-lead").textContent = fr
      ? "Vérifiez votre sélection et laissez vos coordonnées. Je vous confirme le périmètre et le prix avant de commencer."
      : "Review your selection and leave your contact details. I’ll confirm the scope and price before starting.";
    saveSelection(quote.items.map(task => task.id));
  }

  const showError = (message, field) => {
    error.textContent = message;
    error.hidden = false;
    if (field) {
      field.setAttribute("aria-invalid", "true");
      field.focus();
    }
  };
  const clearError = () => {
    error.hidden = true;
    form.querySelectorAll("[aria-invalid]").forEach((el) => el.removeAttribute("aria-invalid"));
  };
  form.addEventListener("input", clearError);

  form.addEventListener("submit", async (event) => {
    event.preventDefault();
    clearError();
    const data = {
      interest: hasPlan ? plan.items.map(item => item.name) : product ? [product.name, request] : [...form.querySelectorAll('input[name="interest"]:checked')].map((box) => box.value),
      name: form.name.value.trim(),
      email: form.email.value.trim(),
      gallery: form.gallery.value.trim(),
      website: form.website.value.trim(),
      message: form.message.value.trim(),
    };
    if (!data.name) return showError(copy.errName, form.name);
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email)) return showError(copy.errEmail, form.email);
    if (!data.gallery) return showError(copy.errGallery, form.gallery);
    if (!hasPlan && !hasQuote && !product && !data.message) return showError(copy.errMessage, form.message);

    const subject = product ? `[${product.id}/${intent}] ${product.name} — ${data.gallery}` : `${copy.subject} — ${data.gallery}`;
    if (!ACCESS_ENDPOINT) {
      const [interestLabel, nameLabel, emailLabel, galleryLabel, websiteLabel] = copy.labels;
      const body = `${copy.greeting}\n\n${hasPlan ? planText(plan, lang) + "\n" : hasQuote ? estimateText(quote, lang) + "\n" : ""}${data.message}\n\n${nameLabel}: ${data.name}\n${emailLabel}: ${data.email}\n${galleryLabel}: ${data.gallery}\n${websiteLabel}: ${data.website || "—"}\n${interestLabel}: ${data.interest.join(", ") || "—"}`;
      window.location.href = `mailto:studio@rrstudio.online?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    } else {
      submit.disabled = true;
      try {
        const response = await fetch(ACCESS_ENDPOINT, {
          method: "POST",
          headers: { Accept: "application/json", "Content-Type": "application/json" },
          body: JSON.stringify({
            ...data,
            ...(hasPlan && { planIds: plan.items.map(item => item.id), period: plan.annual ? "annual" : "monthly" }),
            ...(product && { product: product.id, intent }),
            taskIds: quote.items.map(task => task.id),
            interest: data.interest.join(", "),
            _subject: subject,
            _replyto: data.email,
            language: lang,
            hp: form.hp.value,
            source: "contact page",
          }),
        });
        if (!response.ok) throw new Error(response.status);
        if (hasPlan) for (const item of plan.items) softwareEvent("inquiry_sent", item.id, { intent: "plan", selection: plan.query });
        if (product) softwareEvent("inquiry_sent", product.id, { intent });
      } catch {
        submit.disabled = false;
        return showError(copy.failed);
      }
    }
    if (hasQuote) {
      saveSelection([]);
      history.replaceState(history.state, "", location.pathname);
    }
    form.hidden = true;
    done.hidden = false;
    done.focus();
  });
}
