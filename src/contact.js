import { selection, planText, planRoutes, taskRoutes } from "../content/software/plans.mjs";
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

  // Preserve the topic of legacy project links.
  const params = new URLSearchParams(location.search);
  if (params.get("product") === "mail") {
    location.replace(productUrl(liquidArtwork, lang));
  }
  const legacyCustom = params.get("product") === "personal";
  const wanted = legacyCustom ? "membership" : params.get("interest");
  const preset = wanted && form.querySelector(`input[name="interest"][data-key="${CSS.escape(wanted)}"]`);
  if (preset) preset.checked = true;
  if (wanted === "larger") {
    const legacy = document.createElement("input");
    legacy.type = "checkbox";
    legacy.hidden = true;
    legacy.checked = true;
    legacy.name = "interest";
    legacy.value = "Custom project";
    form.append(legacy);
  }

  const ids = params.get("tasks")?.split(",") || [];
  const quote = estimate(ids, lang);
  const hasQuote = quote.items.length > 0;
  const product = !hasQuote && hosted.find(item => item.id === params.get("product"));
  const intent = params.get("intent") === "price" ? "price" : "demo";
  const fr = lang === "fr";
  const request = intent === "price" ? (fr ? "Tarif" : "Pricing") : (fr ? "Démo" : "Demo");
  const plan = selection((params.get("plan") || "").split(","), params.get("period"));
  const hasPlan = !hasQuote && !product && plan.items.length > 0;
  const trial = hasPlan && params.get("intent") === "trial";
  const membership = wanted === "membership";
  const workshop = wanted === "workshop";
  const service = !hasQuote && !hasPlan && !product && (membership || workshop || wanted === "website");
  if (service) {
    const title = membership ? "Studio Membership" : workshop ? "Workshop" : (fr ? "Votre projet de site web" : "Your website project");
    document.title = title + " — R.R Studio";
    document.querySelector("h1").textContent = title;
    document.querySelector(".cat-lead").textContent = membership
      ? (fr ? "Parlons de votre façon de travailler. 700 € TTC par mois pendant six mois, pour les trois premières galeries. Tarif normal : 990 € par mois." : "Let’s discuss how your gallery works. €700 per month including VAT for six months, for the first three galleries. Regular price: €990 per month.")
      : workshop
      ? (fr ? "Une demi-journée sur vos vrais documents, 350 € TTC. Indiquez le cas concret à confier à l’IA : le studio vous écrira pour fixer la date." : "Half a day using your own documents, €350 including VAT. Tell us which real case to hand to AI and the studio will email you to set a date.")
      : (fr ? "Décrivez votre projet de création ou de refonte. Le studio vous contactera pour préparer un devis." : "Tell us about your new website or redesign. The studio will get in touch to prepare a quote.");
    form.querySelector(".access-tools").hidden = true;
    form.message.placeholder = membership
      ? (fr ? "Quelle tâche vous oblige à passer d’un outil à l’autre ?" : "Which task has you switching between tools?")
      : workshop
      ? (fr ? "Préparer une liste d’œuvres, répondre à un collectionneur…" : "Prepare a list of works, reply to a collector…")
      : (fr ? "Contenus, langues, calendrier…" : "Content, languages, timeline…");
    if (membership) {
      form.message.required = false;
      form.message.closest("label").querySelector("span").textContent = fr ? "Votre besoin (facultatif)" : "Your needs (optional)";
    }
    submit.textContent = membership ? (fr ? "Demander un rendez-vous" : "Request a meeting") : workshop ? (fr ? "Demander une date" : "Request a date") : (fr ? "Demander un devis" : "Request a quote");
    for (const link of document.querySelectorAll("a[hreflang]")) link.search = "?interest=" + wanted;
  }
  if (hasPlan) {
    const title = trial ? (fr ? "Essai gratuit de 14 jours" : "14-day free trial") : fr ? "Votre devis logiciel" : "Your software quote";
    document.querySelector("h1").textContent = title;
    document.title = title + " — R.R Studio";
    document.querySelector(".cat-lead").textContent = trial
      ? (fr ? "Le studio vous contactera par e-mail pour activer votre essai. Aucune carte bancaire requise. Vous ne payez que si vous choisissez de vous abonner." : "The studio will email you to activate your trial. No card required. You only pay if you choose to subscribe.")
      : fr ? "Laissez vos coordonnées pour recevoir un devis personnalisé par e-mail."
      : "Leave your details to receive a personalised quote by email.";
    const summary = document.createElement("div");
    summary.className = "contact-quote";
    const list = document.createElement("p");
    list.textContent = (trial ? (fr ? "Après l’essai, par galerie\n" : "After the trial, per gallery\n") : "") + planText(plan, lang);
    const edit = document.createElement("a");
    const query = plan.query + (trial ? "&intent=trial" : "");
    edit.href = planRoutes[lang];
    edit.textContent = fr ? "Voir les autres logiciels" : "See other products";
    summary.append(list, edit);
    const interests = form.querySelector(".access-tools");
    interests.hidden = true;
    interests.before(summary);
    form.message.required = false;
    form.message.closest("label").querySelector("span").textContent = fr ? "Votre besoin (facultatif)" : "Your needs (optional)";
    form.message.placeholder = fr ? "Quels outils utilisez-vous déjà ?" : "Which tools do you use today?";
    submit.textContent = trial ? (fr ? "Demander mon essai gratuit" : "Request my free trial") : fr ? "Demander mon devis" : "Request my quote";
    done.querySelector(".cat-lead").textContent = trial ? (fr ? "Demande envoyée. Le studio vous écrira pour activer votre essai." : "Request sent. The studio will email you to activate your trial.") : fr ? "Votre demande de devis a été envoyée." : "Your quote request has been sent.";
    for (const link of document.querySelectorAll("a[hreflang]")) link.search = query;
  }
  if (product) {
    const price = intent === "price";
    const title = product.name + " · " + request;
    document.querySelector("h1").textContent = title;
    document.title = title + " — R.R Studio";
    document.querySelector(".cat-lead").textContent = price
      ? (fr ? "Laissez vos coordonnées pour recevoir le tarif de ce logiciel." : "Leave your details to get pricing for this product.")
      : (fr ? "Le studio vous écrira pour convenir d’une démonstration de " + product.name + "." : "The studio will email you to arrange a demo of " + product.name + ".");
    form.querySelector(".access-tools").hidden = true;
    form.message.required = false;
    form.message.closest("label").querySelector("span").textContent = fr ? "Votre besoin (facultatif)" : "Your needs (optional)";
    form.message.placeholder = fr ? "Décrivez votre configuration actuelle" : "Tell us about your current setup";
    submit.textContent = price ? (fr ? "Recevoir le tarif" : "Request pricing") : (fr ? "Demander une démo" : "Request a demo");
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
    edit.href = taskRoutes[lang];
    edit.textContent = fr ? "Voir les autres tâches" : "See other tasks";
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
      ? "Vérifiez votre sélection et laissez vos coordonnées. Le studio confirme le périmètre et le prix avant de commencer."
      : "Review your selection and leave your contact details. The studio will confirm the scope and price before starting.";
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
      message: form.message.value.trim(),
    };
    if (!data.name) return showError(copy.errName, form.name);
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email)) return showError(copy.errEmail, form.email);
    if (!data.gallery) return showError(copy.errGallery, form.gallery);
    if (!hasPlan && !hasQuote && !product && !(service && membership) && !data.message) return showError(copy.errMessage, form.message);

    const subject = service ? `[${wanted}] ${data.gallery}` : trial ? "[trial] " + data.interest.join(", ") : product ? `[${product.id}/${intent}] ${product.name} — ${data.gallery}` : `${copy.subject} — ${data.gallery}`;
    if (!ACCESS_ENDPOINT) {
      const [interestLabel, nameLabel, emailLabel, galleryLabel] = copy.labels;
      const body = `${copy.greeting}\n\n${hasPlan ? planText(plan, lang) + "\n" : hasQuote ? estimateText(quote, lang) + "\n" : ""}${data.message}\n\n${nameLabel}: ${data.name}\n${emailLabel}: ${data.email}\n${galleryLabel}: ${data.gallery}\n${interestLabel}: ${data.interest.join(", ") || "—"}`;
      window.location.href = `mailto:studio@rrstudio.online?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    } else {
      submit.disabled = true;
      try {
        const response = await fetch(ACCESS_ENDPOINT, {
          method: "POST",
          headers: { Accept: "application/json", "Content-Type": "application/json" },
          body: JSON.stringify({
            ...data,
            ...(hasPlan && { ...(trial && {intent: "trial"}), planIds: plan.items.map(item => item.id), period: plan.annual ? "annual" : "monthly" }),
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
        if (hasPlan) for (const item of plan.items) softwareEvent("inquiry_sent", item.id, { intent: trial ? "trial" : "plan", selection: plan.query });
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
    // The card folds down around the thank-you.
    const card = form.closest(".contact-card");
    const before = card.offsetHeight;
    card.querySelector(".contact-head").hidden = true;
    form.hidden = true;
    done.hidden = false;
    done.focus({ preventScroll: true });
    if (card.getBoundingClientRect().top < 0) card.scrollIntoView({ block: "center" });
    if (!matchMedia("(prefers-reduced-motion: reduce)").matches) {
      card.animate([{ height: before + "px" }, { height: card.offsetHeight + "px" }], { duration: 600, easing: "cubic-bezier(0.22, 1, 0.36, 1)" });
    }
  });
}
