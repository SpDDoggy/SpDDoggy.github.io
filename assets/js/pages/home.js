import { products } from "../data/products.js?v=20261227-4";
import { initializeDisplayPreferences } from "../components/display-preferences.js?v=20261227-5";
import { initializeProductTransition } from "../components/product-transition.js?v=20261231-1";
import { initializeToolWheel } from "../components/tool-wheel.js?v=20261227-4";

initializeDisplayPreferences();
initializeToolWheel(products);
initializeProductTransition();
