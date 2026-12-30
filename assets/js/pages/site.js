import { initializeDisplayPreferences } from "../components/display-preferences.js?v=20261227-4";
import { initializeProductTransition } from "../components/product-transition.js?v=20261231-1";

const updateShots=()=>document.querySelectorAll('img[data-shot]').forEach(el=>{
 const url="../../assets/images/products/"+(document.documentElement.lang==="en"?"en":"zh-CN")+"-"+el.dataset.shot;
 if(el.getAttribute("src")!==url)el.src=url;
});
document.addEventListener("dvspatial:languagechange",updateShots);
initializeDisplayPreferences();
initializeProductTransition();
