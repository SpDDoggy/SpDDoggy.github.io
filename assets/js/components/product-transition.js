const route = href => new URL(href).pathname.replace(/\/index\.html$/, "/");

export const initializeProductTransition = () => {
  const links = document.querySelectorAll(".tool-sector[data-product-link], .product-site-header .brand");
  const destinations = new Map([...links].map(link => [route(link.href), link]));

  // Wait for a real navigation so modified clicks and cancelled loads stay native.
  window.addEventListener("pageswap", ({ activation, viewTransition }) => {
    if (!viewTransition) return;
    const url = activation?.entry?.url;
    const link = url && destinations.get(route(url));
    if (!link) {
      viewTransition.skipTransition();
      return;
    }
    if (!link.hasAttribute("data-product-link")) return;

    link.classList.add("is-departing");
    viewTransition.finished.finally(() => link.classList.remove("is-departing"));
  });
};
