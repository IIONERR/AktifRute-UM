export type PinId = "basket" | "voli" | "stadion" | "kolam" | "pantai" | "tenis" | "lab" | "a2";

export type PriceLine = { label: string; value: string };

export type Facility = {
  id: string;
  name: string;
  category: string;
  filter: string;
  sports: string[];
  pin: PinId;
  /** Percent of the campus sheet width. Center of the reference X. */
  x: number;
  /** Percent of the campus sheet height. Center of the reference X. */
  y: number;
  positionNote: string;
  summary: string;
  description: string;
  prices: PriceLine[];
  tax: string;
  hours: string;
  hoursVerified: boolean;
  mapsUrl: string;
  photos: string[];
  amenities: string[];
};

export const PIN_LABEL: Record<PinId, string> = {
  basket: "Hijau",
  voli: "Kuning utara",
  stadion: "Ungu",
  kolam: "Biru",
  pantai: "Pink",
  tenis: "Putih",
  lab: "Merah",
  a2: "Kuning selatan",
};

export const FILTERS = [
  "Semua",
  "Futsal / sepak bola",
  "Basket",
  "Bola voli",
  "Voli pantai",
  "Renang",
  "Tenis",
  "Fitness / gym",
  "Bulu tangkis",
] as const;

export const GOALS = [
  "Meningkatkan kebugaran",
  "Meningkatkan kekuatan dan otot",
  "Meningkatkan stamina",
  "Menjaga kesehatan",
  "Mengembangkan kemampuan olahraga",
  "Rekreasi dan bersosialisasi",
] as const;

export const SPORTS = [
  "Fitness / gym",
  "Futsal / sepak bola",
  "Basket",
  "Bola voli",
  "Voli pantai",
  "Renang",
  "Tenis",
  "Lari / atletik",
  "Bulu tangkis",
  "Beladiri",
  "Yoga / kebugaran umum",
  "Lainnya",
] as const;

/**
 * Marker centers measured from the thick X symbols on Letak Koordinat.jpg.
 * Gambar Eksekusi is the same sheet (mean pixel difference ~2, shift 0),
 * so these percentages land on the identical geographic points.
 */
export const FACILITIES: Facility[] = [
  {
    id: "voli",
    name: "Lapangan Voli UM",
    category: "Bola voli",
    filter: "Bola voli",
    sports: ["Bola voli"],
    pin: "voli",
    x: 27.069,
    y: 16.829,
    positionNote: "Kuning utara, di atas lapangan basket hijau",
    summary: "Lapangan voli di ujung utara kawasan, bersebelahan dengan lapangan basket.",
    description:
      "Lapangan Voli Universitas Negeri Malang merupakan fasilitas olahraga yang mendukung aktivitas latihan rutin, pertandingan internal maupun eksternal, serta penyelenggaraan turnamen mahasiswa. Tempat ini menjadi ruang bagi pecinta bola voli untuk mengembangkan teknik permainan, meningkatkan koordinasi tubuh, melatih kekuatan fisik, dan membangun kekompakan tim.",
    prices: [
      { label: "Harga terendah", value: "Rp60.000 / jam" },
      { label: "Harga tertinggi", value: "Rp100.000 / jam" },
    ],
    tax: "Belum termasuk",
    hours: "Jam operasional belum tercantum pada data sumber.",
    hoursVerified: false,
    mapsUrl: "https://maps.app.goo.gl/oLEyUPD9iww4jSSN6",
    photos: ["/fasilitas/voli/1.jpg"],
    amenities: ["Lapangan bola voli", "Latihan dan turnamen"],
  },
  {
    id: "basket",
    name: "Lapangan Basket UM",
    category: "Bola basket",
    filter: "Basket",
    sports: ["Basket"],
    pin: "basket",
    x: 25.666,
    y: 19.193,
    positionNote: "Hijau, tepat di selatan penanda voli kuning",
    summary: "Lapangan basket di sisi utara kawasan, dekat Lapangan Voli UM.",
    description:
      "Lapangan Basket Universitas Negeri Malang merupakan fasilitas olahraga yang digunakan untuk kegiatan latihan, kompetisi antarfakultas, serta kejuaraan tingkat regional. Fasilitas ini menjadi tempat untuk mengembangkan dribbling, passing, shooting, serta kecepatan, kelincahan, dan koordinasi.",
    prices: [
      { label: "Harga terendah", value: "Rp60.000 / jam" },
      { label: "Harga tertinggi", value: "Rp100.000 / jam" },
    ],
    tax: "Belum termasuk",
    hours: "Jam operasional belum tercantum pada data sumber.",
    hoursVerified: false,
    mapsUrl: "https://maps.app.goo.gl/avpPLiDhLJ2fDHaL7",
    photos: ["/fasilitas/basket/1.jpg"],
    amenities: ["Lapangan basket", "Latihan dan kompetisi"],
  },
  {
    id: "stadion",
    name: "Stadion Cakrawala UM",
    category: "Sepak bola dan lari",
    filter: "Futsal / sepak bola",
    sports: ["Futsal / sepak bola", "Lari / atletik"],
    pin: "stadion",
    x: 27.472,
    y: 27.271,
    positionNote: "Ungu, di tengah lapangan oval stadion",
    summary: "Stadion di lapangan oval utara kawasan kampus, dengan tribun penonton.",
    description:
      "Stadion Sepak Bola Universitas Negeri Malang merupakan fasilitas olahraga yang dirancang untuk menunjang kegiatan latihan, pertandingan antarfakultas, hingga kompetisi tingkat regional. Dilengkapi area lapangan yang representatif dan tribun penonton, fasilitas ini menjadi pilihan bagi mahasiswa maupun komunitas olahraga untuk mengembangkan kemampuan sepak bola, meningkatkan kebugaran fisik, serta membangun kerja sama dan sportivitas dalam tim.",
    prices: [
      { label: "Harga terendah", value: "Rp832.500 / 2 jam (pagi)" },
      { label: "Harga tertinggi", value: "Rp943.500 / 2 jam (malam)" },
    ],
    tax: "Sudah termasuk",
    hours: "Ada tarif pagi dan malam. Rentang jam pastinya belum tercantum.",
    hoursVerified: false,
    mapsUrl: "https://maps.app.goo.gl/WdT3F5bNwjfvvMBSA",
    photos: ["/fasilitas/stadion/1.jpg", "/fasilitas/stadion/2.jpg", "/fasilitas/stadion/3.jpg"],
    amenities: ["Lapangan sepak bola", "Tribun penonton", "Latihan dan pertandingan"],
  },
  {
    id: "kolam",
    name: "Kolam Renang UM",
    category: "Renang",
    filter: "Renang",
    sports: ["Renang"],
    pin: "kolam",
    x: 23.485,
    y: 36.648,
    positionNote: "Biru, di atas bangunan kolam berbentuk persegi",
    summary: "Kolam renang di barat cluster fasilitas, pada bangunan kolam persegi.",
    description:
      "Kolam Renang Universitas Negeri Malang merupakan fasilitas olahraga air yang mendukung kegiatan latihan renang, pembelajaran pendidikan jasmani, aktivitas kebugaran, serta penyelenggaraan perlombaan. Fasilitas ini dapat dimanfaatkan untuk mengembangkan kemampuan berenang, meningkatkan koordinasi gerak, dan melatih daya tahan tubuh.",
    prices: [
      { label: "Harga terendah", value: "Rp15.000 / 2 jam" },
      { label: "Harga tertinggi", value: "Rp2.500.000 / event" },
    ],
    tax: "Belum termasuk",
    hours: "Jam operasional belum tercantum pada data sumber.",
    hoursVerified: false,
    mapsUrl: "https://maps.app.goo.gl/VRMvzJ5RecfXgz128",
    photos: ["/fasilitas/kolam/1.jpg", "/fasilitas/kolam/2.jpg", "/fasilitas/kolam/3.jpg"],
    amenities: ["Kolam renang", "Latihan dan perlombaan"],
  },
  {
    id: "pantai",
    name: "Lapangan Voli Pantai UM",
    category: "Voli pantai",
    filter: "Voli pantai",
    sports: ["Voli pantai", "Bola voli"],
    pin: "pantai",
    x: 27.731,
    y: 35.996,
    positionNote: "Pink, di timur kolam renang",
    summary: "Lapangan pasir di timur kolam, utara gedung Performance Laboratory.",
    description:
      "Lapangan Voli Pantai Universitas Negeri Malang merupakan fasilitas olahraga dengan permukaan pasir yang diperuntukkan bagi kegiatan latihan, pertandingan persahabatan, dan turnamen voli pantai. Permainan di atas pasir melatih keseimbangan, daya tahan, kelincahan, koordinasi, dan kekuatan tubuh.",
    prices: [
      { label: "Harga terendah", value: "Rp80.000 / jam" },
      { label: "Harga tertinggi", value: "Rp250.000 / jam" },
    ],
    tax: "Belum termasuk",
    hours: "Jam operasional belum tercantum pada data sumber.",
    hoursVerified: false,
    mapsUrl: "https://maps.app.goo.gl/KXpttaxAAVXJLHsD9",
    photos: ["/fasilitas/voli-pantai/2.jpg"],
    amenities: ["Permukaan pasir", "Latihan dan turnamen"],
  },
  {
    id: "tenis",
    name: "Lapangan Tennis Cakrawala UM",
    category: "Tenis",
    filter: "Tenis",
    sports: ["Tenis"],
    pin: "tenis",
    x: 31.759,
    y: 38.683,
    positionNote: "Putih, di timur lapangan voli pantai",
    summary: "Tiga lapangan tenis di sisi timur cluster, dekat Performance Laboratory.",
    description:
      "Lapangan Tenis Universitas Negeri Malang merupakan fasilitas olahraga yang dirancang untuk menunjang aktivitas latihan rutin, pertandingan antarmahasiswa, hingga kejuaraan kampus. Dengan permukaan lapangan yang terawat, pencahayaan yang memadai, dan lingkungan yang nyaman, fasilitas ini mendukung pengembangan keterampilan bermain tenis. Tersedia tiga lapangan.",
    prices: [
      { label: "Siang, 06.00–18.00", value: "Rp88.800 / jam" },
      { label: "Malam, 18.00–23.00", value: "Rp99.900 / jam" },
      { label: "Tarif event", value: "Rp1.554.000 / 8 jam" },
    ],
    tax: "Sudah termasuk",
    hours: "06.00–23.00, mengikuti jendela tarif siang dan malam.",
    hoursVerified: true,
    mapsUrl: "https://maps.app.goo.gl/akFvuyVEZDYt52GNA",
    photos: ["/fasilitas/tenis/1.jpg", "/fasilitas/tenis/3.jpg"],
    amenities: ["Tiga lapangan", "Pencahayaan", "Latihan dan kejuaraan"],
  },
  {
    id: "lab",
    name: "Performance Laboratory UM",
    category: "Fitness dan kebugaran",
    filter: "Fitness / gym",
    sports: ["Fitness / gym", "Yoga / kebugaran umum"],
    pin: "lab",
    x: 26.458,
    y: 40.586,
    positionNote: "Merah, pada gedung di selatan voli pantai",
    summary: "Laboratorium performa dan gym di gedung selatan cluster kolam.",
    description:
      "Performance Laboratory UM adalah fasilitas kebugaran untuk latihan fisik dan pengembangan kondisi tubuh. Aktivitas di sini membantu melatih kekuatan otot, meningkatkan daya tahan, mengembangkan kemampuan fungsional, serta mendukung tujuan kebugaran melalui latihan yang konsisten.",
    prices: [
      { label: "Membership", value: "Rp50.000" },
      { label: "Pendaftaran awal", value: "Rp70.000" },
      { label: "Total pembayaran awal", value: "Rp120.000" },
    ],
    tax: "Tidak tercantum pada data sumber",
    hours: "Jam operasional belum tercantum pada data sumber.",
    hoursVerified: false,
    mapsUrl: "https://maps.app.goo.gl/qxiUJMAzMP123out5",
    photos: ["/fasilitas/lab/1.jpg", "/fasilitas/lab/2.jpg"],
    amenities: ["Area fitness", "Latihan kekuatan dan kardio"],
  },
  {
    id: "a2",
    name: "Lapangan Basket A2 UM",
    category: "Bola basket",
    filter: "Basket",
    sports: ["Basket"],
    pin: "a2",
    x: 27.65,
    y: 84.46,
    positionNote: "Kuning selatan, jangan tertukar dengan voli di utara",
    summary: "Lapangan basket terbuka di ujung selatan batas kawasan. Penggunaan gratis.",
    description:
      "Lapangan Basket A2 Universitas Negeri Malang merupakan fasilitas olahraga yang dapat dimanfaatkan secara gratis untuk aktivitas bermain basket, latihan mandiri, maupun kegiatan olahraga bersama. Tempat ini menjadi alternatif bagi mahasiswa dan komunitas yang ingin berlatih tanpa biaya sewa lapangan.",
    prices: [
      { label: "Harga terendah", value: "Rp0" },
      { label: "Harga tertinggi", value: "Rp0" },
      { label: "Biaya penggunaan", value: "Gratis" },
    ],
    tax: "Tidak berlaku",
    hours: "Jam operasional belum tercantum pada data sumber.",
    hoursVerified: false,
    mapsUrl: "https://maps.app.goo.gl/9EckYapvQbCpajsD8",
    photos: ["/fasilitas/basket-a2/1.jpg", "/fasilitas/basket-a2/2.jpg"],
    amenities: ["Lapangan basket terbuka", "Gratis"],
  },
];

export function leadPrice(facility: Facility) {
  if (facility.prices.some((line) => line.value === "Gratis")) return "Gratis";
  return facility.prices[0]?.value ?? "";
}

export function facilityById(id: string | null | undefined) {
  return FACILITIES.find((item) => item.id === id) ?? null;
}

export function facilitiesForSport(sport: string | undefined) {
  if (!sport || sport === "Lainnya") return FACILITIES;
  const matched = FACILITIES.filter((item) => item.sports.includes(sport));
  return matched;
}
