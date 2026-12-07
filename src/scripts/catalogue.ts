/**
 * Progressive enhancement for the perfume catalogue.
 *
 * Every product is already in the HTML. This script only shows, hides and
 * reorders those cards, and mirrors the filters in the URL
 * (?q=&category=&family=&sort=) so filtered views can be shared and
 * header searches land on the right results.
 */

type SortKey = "featured" | "name" | "price-asc" | "price-desc";
const SORT_KEYS: SortKey[] = ["featured", "name", "price-asc", "price-desc"];

export function initCatalogue(form: HTMLFormElement) {
  const grid = document.getElementById(form.dataset.grid ?? "");
  if (!grid) return;

  const cards = [...grid.querySelectorAll<HTMLElement>("[data-product]")];
  const search = form.querySelector<HTMLInputElement>("[data-filter-search]");
  const categoryRadios = [...form.querySelectorAll<HTMLInputElement>("[data-filter-category]")];
  const family = form.querySelector<HTMLSelectElement>("[data-filter-family]");
  const sort = form.querySelector<HTMLSelectElement>("[data-filter-sort]");
  const count = form.querySelector<HTMLElement>("[data-filter-count]");
  const clear = form.querySelector<HTMLButtonElement>("[data-filter-clear]");
  const empty = document.querySelector<HTMLElement>("[data-filter-empty]");
  const emptyClear = document.querySelector<HTMLButtonElement>("[data-filter-empty-clear]");

  const normalise = (s: string) =>
    s
      .toLowerCase()
      .normalize("NFKD")
      .replace(/[̀-ͯ]/g, "")
      .replace(/[^a-z0-9\s]/g, " ")
      .replace(/\s+/g, " ")
      .trim();

  const index = cards.map((card) => ({
    card,
    text: normalise(card.dataset.search ?? ""),
    name: card.dataset.name ?? "",
    categories: (card.dataset.categories ?? "").split(" ").filter(Boolean),
    family: card.dataset.family ?? "",
    price: card.dataset.price ? Number(card.dataset.price) : null,
    rank: Number(card.dataset.rank ?? 0),
  }));

  const state = () => ({
    q: search?.value ?? "",
    category: categoryRadios.find((r) => r.checked)?.value ?? "",
    family: family?.value ?? "",
    sort: (sort?.value as SortKey) ?? "featured",
  });

  const apply = (updateUrl = true) => {
    const { q, category, family: fam, sort: sortKey } = state();
    const terms = normalise(q).split(" ").filter(Boolean);

    const visible = index.filter((item) => {
      if (category && !item.categories.includes(category)) return false;
      if (fam && item.family !== fam) return false;
      return terms.every((t) => item.text.includes(t));
    });

    const sorted = [...visible].sort((a, b) => {
      switch (sortKey) {
        case "name":
          return a.name.localeCompare(b.name);
        case "price-asc":
        case "price-desc": {
          // Products without a price always go last.
          if (a.price === null && b.price === null) return a.rank - b.rank;
          if (a.price === null) return 1;
          if (b.price === null) return -1;
          const diff = sortKey === "price-asc" ? a.price - b.price : b.price - a.price;
          return diff || a.rank - b.rank;
        }
        default:
          return a.rank - b.rank;
      }
    });

    const visibleSet = new Set(sorted.map((i) => i.card));
    for (const item of index) item.card.hidden = !visibleSet.has(item.card);
    // Re-append in sorted order (hidden cards keep their place at the end).
    for (const item of sorted) grid.appendChild(item.card);

    const n = sorted.length;
    if (count) count.textContent = `Showing ${n} ${n === 1 ? "perfume" : "perfumes"}${n !== index.length ? ` of ${index.length}` : ""}`;
    if (empty) empty.hidden = n !== 0;
    grid.hidden = n === 0;

    const filtered = Boolean(q.trim() || category || fam || sortKey !== "featured");
    if (clear) clear.hidden = !filtered;

    if (updateUrl) {
      const params = new URLSearchParams();
      if (q.trim()) params.set("q", q.trim());
      if (category) params.set("category", category);
      if (fam) params.set("family", fam);
      if (sortKey !== "featured") params.set("sort", sortKey);
      const qs = params.toString();
      history.replaceState(null, "", `${location.pathname}${qs ? `?${qs}` : ""}`);
    }
  };

  // Restore state from the URL (e.g. a search submitted from the header).
  const params = new URLSearchParams(location.search);
  if (search && params.get("q")) search.value = params.get("q")!.slice(0, 100);
  const cat = params.get("category");
  const catRadio = categoryRadios.find((r) => r.value === cat);
  if (catRadio) catRadio.checked = true;
  const fam = params.get("family");
  if (family && fam && [...family.options].some((o) => o.value === fam)) family.value = fam;
  const s = params.get("sort") as SortKey | null;
  if (sort && s && SORT_KEYS.includes(s)) sort.value = s;

  const reset = () => {
    if (search) search.value = "";
    categoryRadios.forEach((r) => (r.checked = r.value === ""));
    if (family) family.value = "";
    if (sort) sort.value = "featured";
    apply();
  };

  let timer: number | undefined;
  search?.addEventListener("input", () => {
    window.clearTimeout(timer);
    timer = window.setTimeout(() => apply(), 120);
  });
  form.addEventListener("change", (e) => {
    if (e.target !== search) apply();
  });
  form.addEventListener("submit", (e) => {
    e.preventDefault();
    apply();
  });
  form.addEventListener("reset", (e) => {
    e.preventDefault();
    reset();
    search?.focus();
  });
  emptyClear?.addEventListener("click", () => {
    reset();
    search?.focus();
  });

  apply(false);
}
