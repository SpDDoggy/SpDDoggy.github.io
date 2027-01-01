import { products } from "../data/products.js?v=20270101-2";
import { initializeDisplayPreferences } from "../components/display-preferences.js?v=20261227-5";
import { initializeProductTransition } from "../components/product-transition.js?v=20261231-2";
import { initializeToolWheel } from "../components/tool-wheel.js?v=20270101-2";
import { initializeGitHubStats } from "../components/github-stats.js?v=20270101-2";

initializeDisplayPreferences();
initializeToolWheel(products);
initializeProductTransition();
initializeGitHubStats();
