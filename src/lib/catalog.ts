export type CategoryId = "tees" | "knits" | "shirts" | "hoodies";

export type CatalogMeta = {
  nameAr: string;
  category: CategoryId;
  tone: string;
  edition: string;
};

export const CATEGORY_LABELS: Record<CategoryId | "all", string> = {
  all: "الكل",
  tees: "تيشيرتات",
  knits: "كنيت",
  shirts: "قمصان",
  hoodies: "هوديات",
};

export const CATALOG_META: Record<string, CatalogMeta> = {
  "bone-tee": { nameAr: "تيشيرت ثقيل · عاجي", category: "tees", tone: "#EAE6DD", edition: "01" },
  "cc-graphic": { nameAr: "تيشيرت جرافيك · أسود", category: "tees", tone: "#DCDCD8", edition: "02" },
  "oxford-sky": { nameAr: "قميص أوكسفورد · سماوي", category: "shirts", tone: "#DDECF2", edition: "03" },
  "cardigan-olive": { nameAr: "كارديجان صوف · زيتوني", category: "knits", tone: "#E3E5D7", edition: "04" },
  "hoodie-heather": { nameAr: "هودي · هيثري", category: "hoodies", tone: "#E2E3E2", edition: "05" },
  "sweat-lilac": { nameAr: "سويت شيرت · ليلك", category: "knits", tone: "#EBE2EF", edition: "06" },
  "polo-forest": { nameAr: "بولو بيكيه · أخضر غابي", category: "tees", tone: "#DDE8DF", edition: "07" },
  "henley-brick": { nameAr: "هنلي · طوبى", category: "knits", tone: "#EEE0D9", edition: "08" },
  breton: { nameAr: "كنيت بريتون", category: "knits", tone: "#EAE7DD", edition: "09" },
  "oversized-ochre": { nameAr: "تيشيرت أوفرسايز · مغرة", category: "tees", tone: "#F0E4CE", edition: "10" },
};

export function metaFor(id: string): CatalogMeta {
  return CATALOG_META[id] ?? { nameAr: id, category: "tees", tone: "#E8E5DE", edition: "—" };
}

/** Transparent cut-outs reused as hanging objects outside the rail. */
export const CUTOUTS = {
  bone: "https://cdn.21st.dev/assets/mirror/14/1485bf44725b18fcdba71bfae54d67d648ab3bff4b24215a042c0cc4c895a2e6.webp",
  olive: "https://cdn.21st.dev/assets/mirror/58/581b13c5ca241c653dc94d2c8048c92a60f022cfbaaf153261076d3a6655827e.webp",
  sky: "https://cdn.21st.dev/assets/mirror/47/470a7723cef068f81e8a4c09d1ab3f8630c61b734c2168b10f3858e45efbf31f.webp",
  lilac: "https://cdn.21st.dev/assets/mirror/8e/8e38660e2add9637c27846d9b8d620f2abb228a5a153ccfd7b1c808b6845e1f8.webp",
} as const;

