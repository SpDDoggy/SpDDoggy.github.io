const pointOnCircle = (radius, angle) => {
  const radians = (angle - 90) * Math.PI / 180;
  return {
    x: 50 + radius * Math.cos(radians),
    y: 50 + radius * Math.sin(radians)
  };
};

const ringSegmentPath = (startAngle, endAngle) => {
  const outerRadius = 45;
  const innerRadius = 17.5;
  const outerStart = pointOnCircle(outerRadius, startAngle);
  const outerEnd = pointOnCircle(outerRadius, endAngle);
  const innerEnd = pointOnCircle(innerRadius, endAngle);
  const innerStart = pointOnCircle(innerRadius, startAngle);
  const largeArc = endAngle - startAngle > 180 ? 1 : 0;

  return [
    `M ${outerStart.x} ${outerStart.y}`,
    `A ${outerRadius} ${outerRadius} 0 ${largeArc} 1 ${outerEnd.x} ${outerEnd.y}`,
    `L ${innerEnd.x} ${innerEnd.y}`,
    `A ${innerRadius} ${innerRadius} 0 ${largeArc} 0 ${innerStart.x} ${innerStart.y}`,
    "Z"
  ].join(" ");
};

export const initializeToolWheel = (products) => {
  const wheel = document.querySelector(".wheel");
  const pathGroup = document.querySelector("[data-segment-paths]");
  const segmentControls = document.querySelector("[data-segment-controls]");
  const activeName = document.querySelector("[data-active-name]");

  if (!wheel || !pathGroup || !segmentControls || products.length < 2) return;

  const sectors = [];
  let selectedIndex = -1;

  const selectProduct = (index) => {
    const next = (index + products.length) % products.length;
    if (next === selectedIndex) return;
    selectedIndex = next;
    const activeProduct = products[selectedIndex];

    wheel.setAttribute("data-active", String(selectedIndex));
    sectors.forEach(({ control, path, caption }, sectorIndex) => {
      const isActive = sectorIndex === selectedIndex;
      path.classList.toggle("is-active", isActive);
      caption.classList.toggle("is-active", isActive);
      if (!control.hasAttribute("href")) {
        control.setAttribute("aria-pressed", String(isActive));
      } else if (isActive) {
        control.setAttribute("aria-current", "true");
      } else {
        control.removeAttribute("aria-current");
      }
    });

    if (activeName) activeName.textContent = activeProduct.name;
  };

  const segmentAngle = 360 / products.length;
  const gapAngle = Math.min(1.8, 7 / products.length);
  const labelRadius = products.length === 2 ? 29.4 : products.length <= 5 ? 36 : 37;
  const labelWidth = products.length === 2 ? 44 : products.length <= 4 ? 31 : products.length <= 5 ? 26 : products.length <= 6 ? 23 : 19;

  wheel.style.setProperty("--segment-count", String(products.length));
  wheel.style.setProperty("--tool-label-width", `${labelWidth}%`);
  wheel.setAttribute("data-count", String(products.length));

  products.forEach((product, index) => {
    const centerAngle = index * segmentAngle;
    const startAngle = centerAngle - segmentAngle / 2 + gapAngle;
    const endAngle = centerAngle + segmentAngle / 2 - gapAngle;
    const labelPoint = pointOnCircle(labelRadius, centerAngle);

    const path = document.createElementNS("http://www.w3.org/2000/svg", "path");
    path.id = `dial-${product.id}`;
    path.setAttribute("class", "segment-path");
    path.setAttribute("d", ringSegmentPath(startAngle, endAngle));

    // One native link per sector. The path alone determines the pointer target.
    const control = document.createElementNS(path.namespaceURI, product.pageUrl ? "a" : "g");
    control.dataset.tool = String(index);
    control.setAttribute("aria-label", product.name);
    const caption = document.createElement("div");
    caption.className = "tool-sector";
    caption.id = `tool-caption-${index}`;
    caption.style.left = `${labelPoint.x}%`;
    caption.style.top = `${labelPoint.y}%`;
    caption.dataset.product = product.id;

    if (product.pageUrl) {
      control.setAttribute("href", product.pageUrl);
      control.dataset.productLink = caption.id;
      if (product.external) {
        control.setAttribute("target", "_blank");
        control.setAttribute("rel", "noreferrer");
      }
    } else {
      control.setAttribute("role", "button");
      control.setAttribute("tabindex", "0");
    }
    control.append(path);
    pathGroup.append(control);

    const label = document.createElement("span");
    label.textContent = product.name;
    caption.append(label);
    const kind = document.createElement("small");
    kind.id = `${caption.id}-description`;
    control.setAttribute("aria-describedby", kind.id);
    const translate = () => {
      kind.textContent = product.description[document.documentElement.lang === "en" ? "en" : "zh"];
    };
    document.addEventListener("dvspatial:languagechange", translate);
    translate();
    caption.append(kind);
    control.addEventListener("pointerenter", () => selectProduct(index));
    control.addEventListener("focus", () => selectProduct(index));
    control.addEventListener("keydown", event => {
      if (!product.pageUrl && (event.key === "Enter" || event.key === " ")) event.preventDefault();
      selectProduct(index);
    });
    segmentControls.append(caption);
    sectors.push({ control, path, caption });
  });

  wheel.addEventListener("pointerleave", () => {
    const focused = pathGroup.querySelector("[data-tool]:focus-visible");
    if (focused) selectProduct(Number(focused.dataset.tool));
  });

  document.addEventListener("click", (event) => {
    if (!(event.target instanceof Element)) return;

    const selector = event.target.closest("[data-tool]");
    if (selector) {
      selectProduct(Number(selector.getAttribute("data-tool")));
      return;
    }

    const cycleButton = event.target.closest("[data-cycle]");
    if (!cycleButton) return;

    const direction = cycleButton.getAttribute("data-cycle");
    selectProduct(selectedIndex + (direction === "previous" ? -1 : 1));
  });

  selectProduct(0);
};
