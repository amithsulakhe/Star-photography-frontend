const LABELS = {
  "milky-way": "Milky Way",
  aurora: "Aurora",
  "deep-sky": "Deep sky",
  portrait: "Portrait",
  landscape: "Landscape",
};

export function categoryLabel(id) {
  return LABELS[id] || id;
}

export function money(value) {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    maximumFractionDigits: 0,
  }).format(value);
}

export const FILTERS = [
  { id: "all", label: "All nights" },
  { id: "milky-way", label: "Milky Way" },
  { id: "aurora", label: "Aurora" },
  { id: "deep-sky", label: "Deep sky" },
  { id: "portrait", label: "Portraits" },
  { id: "landscape", label: "Landscape" },
];
