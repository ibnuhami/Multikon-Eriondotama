export enum Category {
  MEMASAK = 'Memasak',
  PENDINGINAN = 'Pendinginan',
  MEJA_STAINLESS = 'Meja Stainless',
  BAK_CUCI = 'Bak Cuci',
  PERSIAPAN = 'Persiapan',
  VENTILASI = 'Ventilasi',
}

export interface Product {
  id: string;
  name: string;
  category: Category;
  price: number;
  image: string;
  sku: string;
  description: string;
  features: string[];
  specs: Record<string, string>;
  isNew?: boolean;
  isBestSeller?: boolean;
}

export interface CartItem extends Product {
  quantity: number;
}

export interface NavItem {
  id: string;
  label: string;
}

export const NAV_ITEMS: NavItem[] = [
  { id: 'beranda', label: 'Beranda' },
  { id: 'tentang', label: 'Tentang Kami' },
  { id: 'layanan', label: 'Layanan' },
  { id: 'toko', label: 'Toko' },
  { id: 'proyek', label: 'Proyek' },
  { id: 'kontak', label: 'Kontak' },
];

export const INITIAL_PRODUCTS: Product[] = [
  {
    id: '1',
    name: 'Wastafel Industri Ganda',
    category: Category.BAK_CUCI,
    price: 4500000,
    image: 'https://images.unsplash.com/photo-1584622650111-993a426fbf0a?auto=format&fit=crop&q=80&w=800',
    sku: 'MK-SNK-01',
    description: 'Wastafel ganda berbahan stainless steel 304 dengan kran fleksibel industri.',
    features: [
      'Material SS 304 anti karat',
      'Desain ergonomis',
      'Mudah dibersihkan',
    ],
    specs: {
      'Dimensi': '1200 x 600 x 850 mm',
      'Material': 'SS 304',
      'Ketebalan': '1.2 mm',
    },
    isBestSeller: true,
  },
  {
    id: '2',
    name: 'Kompor Gas 4 Tungku',
    category: Category.MEMASAK,
    price: 12750000,
    image: 'https://images.unsplash.com/photo-1556910103-1c02745aae4d?auto=format&fit=crop&q=80&w=800',
    sku: 'MK-STV-04',
    description: 'Kompor gas industri dengan tekanan tinggi untuk memasak volume besar.',
    features: [
      'High pressure burner',
      'Struktur baja kokoh',
      'Pemantik otomatis',
    ],
    specs: {
      'Tungku': '4 Burners',
      'Konsumsi Gas': '1.5 kg/h',
      'Berat': '45 kg',
    },
    isNew: true,
  },
  {
    id: '3',
    name: 'Oven Pro Konveksi',
    category: Category.MEMASAK,
    price: 28900000,
    image: 'https://images.unsplash.com/photo-1544233726-9f1d2b27be8b?auto=format&fit=crop&q=80&w=800',
    sku: 'MK-OVN-02',
    description: 'Oven konveksi elektrik dengan distribusi panas merata.',
    features: [
      'Kontrol digital',
      'Kaca tempered tahan panas',
      'Timer otomatis',
    ],
    specs: {
      'Daya': '3500 W',
      'Kapasitas': '60 Liter',
      'Suhu': '30 - 300°C',
    },
  },
  {
    id: '4',
    name: 'Freezer XL Vertikal',
    category: Category.PENDINGINAN,
    price: 18200000,
    image: 'https://images.unsplash.com/photo-1584622781564-1d9876a13300?auto=format&fit=crop&q=80&w=800',
    sku: 'MK-FRZ-XL',
    description: 'Freezer vertikal kapasitas besar untuk penyimpanan bahan makanan beku.',
    features: [
      'Sistem pendingin cepat',
      'Rak dapat diatur',
      'Efisiensi energi tinggi',
    ],
    specs: {
      'Volume': '450 Liter',
      'Suhu': '-18 to -22°C',
      'Dimensi': '700 x 750 x 1950 mm',
    },
  },
  {
    id: '5',
    name: 'Meja Persiapan Premium MK-I',
    category: Category.MEJA_STAINLESS,
    price: 4500000,
    image: 'https://images.unsplash.com/photo-1590604518086-302324e930bf?auto=format&fit=crop&q=80&w=800',
    sku: 'MK-TBL-7721',
    description: 'Meja kerja industri berbahan stainless steel 304 food-grade dengan konstruksi heavy-duty.',
    features: [
      'Kaki dapat disesuaikan',
      'Undershelf luas',
      'NSF Certified',
    ],
    specs: {
      'Dimensi': '1200 x 700 x 850 mm',
      'Kapasitas Beban': 'Up to 250 Kg',
      'Material': 'SS 304 Food Grade',
    },
  },
];
