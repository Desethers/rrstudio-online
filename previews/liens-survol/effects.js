// Temporary page: ten hover effects for the home text links. Touch: tap a link to play it.
const LABEL = "Découvrir les sites web";
const arrow = '<svg viewBox="0 0 16 16" width="14" height="14" fill="none" stroke="currentColor" stroke-width="1.3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 8h10M9 4l4 4-4 4"/></svg>';
const letters = [...LABEL].map((c, i) => `<i style="--i:${i}" data-c="${c}">${c === " " ? "&nbsp;" : c}</i>`).join("");
const effects = [
  ["redraw", "La ligne se redessine", LABEL],
  ["grow", "Un trait court s’allonge", LABEL],
  ["center", "La ligne s’ouvre depuis le centre", LABEL],
  ["wave", "La ligne devient une vague", `${LABEL}<svg class="wave" viewBox="0 0 200 8" preserveAspectRatio="none" aria-hidden="true"><path/></svg>`],
  ["dots", "Les pointillés deviennent un trait", LABEL],
  ["roll", "Les lettres roulent", `<span class="roll" aria-hidden="true">${letters}</span>`],
  ["ink", "Le texte gris s’encre", LABEL],
  ["arrow", "Une flèche arrive", `<span>${LABEL}</span>${arrow}`],
  ["frame", "La ligne passe au-dessus", LABEL],
  ["peek", "Une image de galerie apparaît", `${LABEL}<img src="/mockups/your-friends.jpg" alt="">`],
];
document.querySelector("#grid").innerHTML = effects.map(([key, name, html], i) => `
  <section>
    <p class="name"><b>${i + 1}</b>${name}</p>
    <p class="context">Un nouveau site ?<br>Le studio le conçoit sur devis.</p>
    <a class="fx fx-${key}" href="#" aria-label="${LABEL}">${html}</a>
  </section>`).join("");
document.addEventListener("click", (event) => {
  if (event.target.closest(".fx")) event.preventDefault();
});
