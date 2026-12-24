// Task category pages (/tasks/*, /fr/taches/*): same header and tokens as the
// landing page, plus the category layout. No landing scripts run here; "Add to
// estimate" links back to the landing page with ?add=<task id>, which main.js reads.
import "./styles/tokens.css";
import "./styles/base.css";
import "./styles/components.css";
import "./styles/sections.css";
import "./styles/category.css";
import "./footer-form.js";
import "./mobile-menu.js";
import { initFooterCurtain } from "./footer-curtain.js";

import "./software-events.js";

initFooterCurtain();
