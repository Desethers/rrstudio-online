import "./styles/product-scenes.css";
import "./styles/software.css";
import { softwareEvent } from "./software-events.js";

const fit = new ResizeObserver(entries => {
  for (const {target, contentRect} of entries) {
    if (contentRect.width) target.style.setProperty("--ps-scale", contentRect.width / 360);
  }
});
document.querySelectorAll(".software-example .product-scene").forEach(scene => fit.observe(scene));

const channelPicker = document.querySelector(".channel-picker");
if (channelPicker) {
  const options = [...channelPicker.querySelectorAll("button")];
  const selectChannel = selected => {
    for (const option of options) {
      const active = option === selected;
      const channel = document.getElementById(option.getAttribute("aria-controls"));
      option.setAttribute("aria-pressed", String(active));
      channel.hidden = !active;
    }
  };
  for (const option of options) {
    option.addEventListener("click", () => selectChannel(option));
  }
  selectChannel(channelPicker.querySelector('[aria-pressed="true"]'));
  channelPicker.hidden = false;
}

// Keep all products visible when JavaScript is unavailable.
const tablist = document.querySelector(".portfolio-tabs");
if (tablist) {
  const tabs = [...tablist.querySelectorAll('[role="tab"]')];
  const panels = tabs.map(tab => document.getElementById(tab.getAttribute("aria-controls")));

  function setPeriod(period) {
    for (const panel of panels) {
      for (const price of panel.querySelectorAll("[data-plan-price]")) price.hidden = price.dataset.planPrice !== period;
      for (const button of panel.querySelectorAll(".portfolio-cycle button")) {
        button.setAttribute("aria-pressed", String(button.value === period));
      }
      const link = panel.querySelector(".plan-link");
      const url = new URL(link.href);
      url.searchParams.set("period", period);
      link.href = url.href;
    }
  }

  for (const panel of panels) {
    const cycle = panel.querySelector(".portfolio-cycle");
    for (const button of cycle.querySelectorAll("button")) {
      button.addEventListener("click", () => setPeriod(button.value));
    }
    cycle.hidden = false;
  }

  function activate(selected) {
    tabs.forEach((tab, i) => {
      const active = tab === selected;
      tab.tabIndex = active ? 0 : -1;
      tab.setAttribute("aria-selected", String(active));
      panels[i].hidden = !active;
    });
  }

  tabs.forEach((tab, i) => {
    panels[i].setAttribute("role", "tabpanel");
    panels[i].setAttribute("aria-labelledby", tab.id);
    tab.addEventListener("click", () => activate(tab));
    tab.addEventListener("keydown", event => {
      const next = {
        ArrowLeft: (i + tabs.length - 1) % tabs.length,
        ArrowRight: (i + 1) % tabs.length,
        Home: 0,
        End: tabs.length - 1,
      }[event.key];
      if (next === undefined) return;
      event.preventDefault();
      activate(tabs[next]);
      tabs[next].focus();
    });
  });
  activate(tablist.querySelector('[aria-selected="true"]'));
  tablist.hidden = false;

  // Distinguish exposure to a tab label from seeing the actual product.
  const exposure = new IntersectionObserver(entries => {
    for (const {target, isIntersecting, intersectionRatio} of entries) {
      if (!isIntersecting || intersectionRatio < .5) continue;
      const isTab = target.getAttribute("role") === "tab";
      const index = (isTab ? tabs : panels).indexOf(target);
      softwareEvent(isTab ? "impression" : "panel_view", tabs[index].dataset.product, {
        position: index + 1, placement: "portfolio",
      });
      exposure.unobserve(target);
    }
  }, { threshold: .5 });
  [...tabs, ...panels].forEach(element => exposure.observe(element));
}
