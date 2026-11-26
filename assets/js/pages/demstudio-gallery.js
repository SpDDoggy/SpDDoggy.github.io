import { works } from "../data/demstudio-gallery.js?v=20261127-1";
import { initializeDisplayPreferences } from "../components/display-preferences.js?v=20261123-1";
const root = new URL("../../../", import.meta.url);
const grid = document.querySelector("#gallery-grid");
const viewer = document.querySelector(".art-viewer");
let activeWork;
const english = () => document.documentElement.lang === "en";
function updateViewer() {
 if (!activeWork) return;
 const title = english() ? activeWork.titleEn : activeWork.title;
 viewer.querySelector("img").alt = title;
 viewer.querySelector("strong").textContent = title;
 viewer.querySelector("span").textContent = english() ? activeWork.authorEn : activeWork.author;
}
for (const work of works) {
 const figure = document.createElement("figure"); figure.className = "artwork";
 const button = document.createElement("button"); button.type = "button";
 button.setAttribute("aria-label", `查看：${work.title}`); button.dataset.ariaEn = `View: ${work.titleEn}`;
 const image = document.createElement("img"); image.src = new URL(work.image, root); image.alt = work.title; image.dataset.altEn = work.titleEn; image.width = work.width; image.height = work.height; image.loading = grid.children.length ? "lazy" : "eager";
 button.append(image);
 const caption = document.createElement("figcaption");
 const title = document.createElement("h2"); title.textContent = work.title; title.dataset.copyEn = work.titleEn;
 const credit = document.createElement(work.authorUrl ? "a" : "span"); credit.className = "art-credit"; credit.textContent = work.author; credit.dataset.copyEn = work.authorEn;
 if (work.authorUrl) { credit.href = work.authorUrl; credit.target = "_blank"; credit.rel = "noopener"; }
 caption.append(title, credit);
 if (work.sourceUrl) { const source = document.createElement("a"); source.href = work.sourceUrl; source.textContent = "来源 ↗"; source.dataset.copyEn = "Source ↗"; source.target = "_blank"; source.rel = "noopener"; caption.append(source); }
 figure.append(button, caption); grid.append(figure);
 button.addEventListener("click", () => { activeWork = work; viewer.querySelector("img").src = image.src; viewer.querySelector(".viewer-caption a").href = image.src; updateViewer(); viewer.showModal(); });
}
viewer.querySelector(".viewer-close").addEventListener("click", () => viewer.close());
viewer.addEventListener("click", event => { if (event.target === viewer) { const box = viewer.getBoundingClientRect(); if (event.clientX < box.left || event.clientX > box.right || event.clientY < box.top || event.clientY > box.bottom) viewer.close(); } });
document.addEventListener("dvspatial:languagechange", updateViewer);
initializeDisplayPreferences();
