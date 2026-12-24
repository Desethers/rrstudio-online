import "./styles/workshop-list.css";

/* Home: opening a Workshop topic closes the one already open. */
export function initWorkshopList(list) {
  if (!list) return;
  const buttons = [...list.querySelectorAll("h3 button")];
  for (const button of buttons) {
    button.addEventListener("click", () => {
      const open = button.getAttribute("aria-expanded") === "true";
      for (const other of buttons) other.setAttribute("aria-expanded", String(other === button && !open));
    });
  }
}
