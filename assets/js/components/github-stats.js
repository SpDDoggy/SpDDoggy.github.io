const cacheLifetime = 30 * 60 * 1000;
const isCount = value => Number.isSafeInteger(value) && value >= 0;
const formatter = new Intl.NumberFormat("en-US");

async function github(path, signal) {
  const response = await fetch(`https://api.github.com/repos/${path}`, {
    signal,
    credentials: "omit",
    referrerPolicy: "no-referrer"
  });
  if (!response.ok) throw new Error(`GitHub HTTP ${response.status}`);
  return response;
}

async function stars(repo, signal) {
  const response = await github(repo, signal);
  return (await response.json()).stargazers_count;
}

async function downloads(repo, signal) {
  // Count every asset, including manifests and checksums, across all releases.
  let total = 0;
  for (let page = 1; ; page++) {
    const response = await github(`${repo}/releases?per_page=100&page=${page}`, signal);
    const releases = await response.json();
    if (!Array.isArray(releases)) throw new Error("Invalid releases");
    for (const release of releases) {
      if (!Array.isArray(release.assets)) throw new Error("Invalid assets");
      for (const asset of release.assets) {
        if (!isCount(asset.download_count)) throw new Error("Invalid download count");
        total += asset.download_count;
      }
    }
    if (!response.headers.get("Link")?.includes('rel="next"')) return total;
  }
}

function readCache(key, snapshotTime) {
  try {
    const entry = JSON.parse(localStorage.getItem(key));
    if (isCount(entry?.count) && entry.time >= snapshotTime && entry.time <= Date.now()) return entry;
  } catch {
    // Storage may be disabled.
  }
}

async function refreshCount(repo, element, key, load, snapshotTime) {
  const cacheKey = `dvspatial:github:${repo}:${key}`;
  const cached = readCache(cacheKey, snapshotTime);
  if (cached) {
    element.textContent = formatter.format(cached.count);
    if (Date.now() - cached.time < cacheLifetime) return;
  }

  const request = new AbortController();
  const timeout = setTimeout(() => request.abort(), 10000);
  try {
    const count = await load(repo, request.signal);
    if (!isCount(count)) return;
    element.textContent = formatter.format(count);
    localStorage.setItem(cacheKey, JSON.stringify({ count, time: Date.now() }));
  } catch {
    // Keep the last complete count or the verified HTML snapshot.
  } finally {
    clearTimeout(timeout);
  }
}

export function initializeGitHubStats() {
  const source = document.querySelector("[data-stats-as-of]");
  if (!source) return;
  const snapshotTime = Date.parse(source.dataset.statsAsOf);

  for (const link of source.querySelectorAll("[data-repo]")) {
    const caption = document.querySelector(`.tool-sector[data-product="${link.dataset.repo}"]`);
    if (!caption) continue;

    // A sector has one destination. Its figures are part of the caption, not links.
    const stats = document.createElement("span");
    stats.className = "wheel-stats";
    stats.id = `${caption.id}-stats`;
    stats.innerHTML = `
      <span><svg viewBox="0 0 24 24" aria-hidden="true"><path d="m12 2.3 3.02 6.12 6.76.99-4.89 4.75 1.15 6.73L12 17.71l-6.04 3.18 1.15-6.73-4.89-4.75 6.76-.99Z"/></svg><span data-stars></span><span class="stat-unit"> GitHub Stars </span></span>
      <span><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3v12m-4.5-4.5L12 15l4.5-4.5M4 15v5h16v-5"/></svg><span data-downloads></span><span class="stat-unit" data-unit></span></span>`;
    caption.append(stats);
    const sector = document.querySelector(`[data-product-link="${caption.id}"]`);
    sector.setAttribute("aria-describedby", `${sector.getAttribute("aria-describedby")} ${stats.id}`);
    const translate = () => {
      stats.querySelector("[data-unit]").textContent = document.documentElement.lang === "en" ? " downloads" : " 次下载";
    };
    translate();
    document.addEventListener("dvspatial:languagechange", translate);

    const repo = link.pathname.slice(1);
    for (const [key, load] of [["stars", stars], ["downloads", downloads]]) {
      const element = stats.querySelector(`[data-${key}]`);
      element.textContent = formatter.format(Number(link.dataset[key]));
      window.addEventListener("pageshow", () => refreshCount(repo, element, key, load, snapshotTime));
    }
  }
}
