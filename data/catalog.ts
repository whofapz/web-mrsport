export const patterns = ["stripe", "sash", "half", "yoke", "pin", "fade", "block"] as const;

export type JerseyItem = {
  id: string;
  name: string;
  base: string;
  accent: string;
  ink: string;
  pattern: (typeof patterns)[number];
  number: string;
  note: string;
  image: string;
};

export const catalog: JerseyItem[] = [
  { id: "katalog1", name: "Contoh Desain 01", base: "#8e1c2e", accent: "#0d0d0f", ink: "#f4f0e8", pattern: "sash", number: "10", note: "Contoh desain jersey custom.", image: "/images/catalog/katalog1.jpg" },
  { id: "katalog2", name: "Contoh Desain 02", base: "#f0df56", accent: "#1c2d42", ink: "#1c2d42", pattern: "stripe", number: "7", note: "Contoh desain jersey custom.", image: "/images/catalog/katalog2.jpg" },
  { id: "katalog3", name: "Contoh Desain 03", base: "#273a4c", accent: "#a7b8c9", ink: "#f4f0e8", pattern: "yoke", number: "9", note: "Contoh desain jersey custom.", image: "/images/catalog/katalog3.jpg" },
  { id: "katalog4", name: "Contoh Desain 04", base: "#c22b41", accent: "#1f1f24", ink: "#f4f0e8", pattern: "block", number: "8", note: "Contoh desain jersey custom.", image: "/images/catalog/katalog4.jpg" },
  { id: "katalog5", name: "Contoh Desain 05", base: "#df5b3f", accent: "#111114", ink: "#f4f0e8", pattern: "fade", number: "11", note: "Contoh desain jersey custom.", image: "/images/catalog/katalog5.jpg" },
  { id: "katalog6", name: "Contoh Desain 06", base: "#17171b", accent: "#c22b41", ink: "#f4f0e8", pattern: "pin", number: "4", note: "Contoh desain jersey custom.", image: "/images/catalog/katalog6.jpg" },
];

// Featured items are selected in app/page.tsx.
