const route = href => new URL(href, document.baseURI).pathname.replace(/\/index\.html$/, "/");

export const initializeProductTransition = () => {
  const links = document.querySelectorAll(".wheel [data-product-link], .product-site-header .brand");
  const destinations = new Map([...links].map(link => [route(link.getAttribute("href")), link]));

  // Wait for a real navigation so modified clicks and cancelled loads stay native.
  window.addEventListener("pageswap", ({ activation, viewTransition }) => {
    if (!viewTransition) return;
    const url = activation?.entry?.url;
    const link = url && destinations.get(route(url));
    if (!link) {
      viewTransition.skipTransition();
      return;
    }
    // Keep the snapshot anchored to the label, independent of the curved hit area.
    const labelId = link.dataset.productLink;
    const label = labelId && document.getElementById(labelId);
    if (!label) return;
    label.classList.add("is-departing");
    viewTransition.finished.finally(() => label.classList.remove("is-departing"));
  });
};
