export const site = {
  name: "MR Sport Apparel",
  url: "https://mrsportapparel.id",
  whatsapp: "6288232326111", // Ganti dengan nomor WhatsApp bisnis.
  instagram: "https://instagram.com/mr_sport_apparel",
  threads: "https://www.threads.net/@mr_sport_apparel",
  address: "Kloron RT 03, Bawuran I, Segoroyoso, Kec. Pleret, Kabupaten Bantul, Daerah Istimewa Yogyakarta 55791",
  mapsUrl: "https://maps.app.goo.gl/KfM2wqsnMoxPHUy48",
  mapsEmbedUrl:
    "https://maps.google.com/maps?q=MR%20SPORT%20APPAREL%20(CUSTOM%20JERSEY%20JOGJA)%20%40-7.8772127%2C110.4118682&t=&z=17&ie=UTF8&iwloc=&output=embed",
  hours: "Senin–Sabtu, 10.00–20.00 WIB", // Ganti bila perlu.
};

export const whatsappUrl = (message: string) =>
  `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(message)}`;
