export const CATEGORIES = [
  {
    id: "dresses",
    name: "Dresses",
    count: 24,
    image: "https://www.mytheresa.com/image/1094/1238/100/fd/P01060886.jpg",
  },
  {
    id: "blazers",
    name: "Blazers & Jackets",
    count: 18,
    image:
      "https://cdn-images.farfetch-contents.com/33/40/42/54/33404254_65395485_1000.jpg",
  },
  {
    id: "skirts",
    name: "Skirts",
    count: 12,
    image:
      "https://bokitta.com/cdn/shop/files/2-PIECE-ABAYA-DRESS-SET-Stone_0007_IMG-8229_jpg_ad0b4665-f406-44d2-9746-3f80787f93c6.jpg?v=1751019632&width=1080",
  },
  {
    id: "activewear",
    name: "Activewear",
    count: 15,
    image:
      "https://bokitta.com/cdn/shop/files/Haya-Sets-Catalog-17.jpg?v=1771483091&width=1080",
  },
  {
    id: "bags",
    name: "Handbags",
    count: 10,
    image:
      "https://bokitta.com/cdn/shop/files/2-PIECE-ABAYA-DRESS-SET-Stone_0000_IMG-8170_jpg.jpg?v=1739282955&width=1080",
  },
  {
    id: "jewelry",
    name: "Jewelry",
    count: 22,
    image:
      "https://bokitta.com/cdn/shop/files/Haya-Sets-Catalog-Updated-21.jpg?v=1771483091&width=1080",
  },
  {
    id: "shoes",
    name: "Heels & Shoes",
    count: 16,
    image:
      "https://bokitta.com/cdn/shop/files/WildTruffle-Jersey-Shawl-1_33b33159-b512-4eb0-95ca-8d2dad02b1fc.jpg?v=1763657577&width=1080",
  },
  {
    id: "skincare",
    name: "Skincare & Makeup",
    count: 30,
    image: "https://www.mytheresa.com/image/1094/1238/100/fd/P01060886.jpg",
  },
];

export const BRANDS = [
  { id: "chanel", name: "Chanel", logo: "CHANEL" },
  { id: "dior", name: "Dior", logo: "DIOR" },
  { id: "gucci", name: "Gucci", logo: "GUCCI" },
  { id: "prada", name: "Prada", logo: "PRADA" },
  { id: "saint-laurent", name: "Saint Laurent", logo: "YSL" },
  { id: "valentino", name: "Valentino", logo: "VALENTINO" },
];

export const PRODUCTS = [
  {
    id: 1,
    name: "Aurelia Silk Wrap Midi Dress",
    brand: "Saint Laurent",
    category: "Dresses",
    categoryId: "dresses",
    price: 1850,
    discountPrice: 1480,
    rating: 4.8,
    reviewCount: 42,
    images: [
      "https://www.mytheresa.com/image/1094/1238/100/fd/P01060886.jpg",
      "https://www.mytheresa.com/image/1094/1238/100/fd/P01060886_b1.jpg",
    ],
    sizes: ["XS", "S", "M", "L"],
    colors: [
      { name: "Blush Pink", code: "#F8BBD0" },
      { name: "Noir Black", code: "#222222" },
      { name: "Emerald", code: "#004D40" },
    ],
    stockStatus: "In Stock",
    description:
      "Crafted from 100% luxury mulberry silk, this elegant wrap dress features a flattering v-neckline, cascading self-tie sash, and sophisticated midi length. Ideal for high-end dinner events or late-night cocktail parties.",
    materialInfo: "100% Mulberry Silk. Dry clean only. Made in France.",
    features: [
      "Real wrap front closure",
      "Unlined for soft drape",
      "Midi length cuff detailing",
      "Concealed inner snap buttons",
    ],
    isNew: true,
    isBestseller: true,
    isTrending: false,
    isSale: true,
  },
  {
    id: 2,
    name: "Classic Tailored Wool Blazer",
    brand: "Dior",
    category: "Blazers",
    categoryId: "blazers",
    price: 2450,
    rating: 4.9,
    reviewCount: 29,
    images: [
      "https://www.mytheresa.com/image/1094/1238/100/fd/P01060886_b1.jpg",
      "https://www.mytheresa.com/image/1094/1238/100/fd/P01060886.jpg",
    ],
    sizes: ["S", "M", "L", "XL"],
    colors: [
      { name: "Ivory White", code: "#FFFFFF" },
      { name: "Navy Blue", code: "#1A237E" },
      { name: "Charcoal", code: "#37474F" },
    ],
    stockStatus: "Low Stock",
    description:
      "An iconic silhouette. This tailored wool blazer boasts structured shoulders, notched lapels, and double-breasted closure. The premium silk lining ensures comfortable layering for all seasons.",
    materialInfo:
      "Exterior: 100% Virgin Wool. Lining: 100% Silk. Dry clean only.",
    features: [
      "Double-breasted front",
      "Flap pockets",
      "Structured shoulder pads",
      "Gold-plated accent buttons",
    ],
    isNew: false,
    isBestseller: true,
    isTrending: true,
    isSale: false,
  },
  {
    id: 3,
    name: "Saffiano Leather L'Amour Handbag",
    brand: "Prada",
    category: "Bags",
    categoryId: "bags",
    price: 3200,
    discountPrice: 2850,
    rating: 4.7,
    reviewCount: 56,
    images: [
      "https://cdn-images.farfetch-contents.com/33/22/88/73/33228873_64111579_1000.jpg",
      "https://cdn-images.farfetch-contents.com/33/22/88/73/33228873_64011131_1000.jpg",
    ],
    sizes: ["One Size"],
    colors: [
      { name: "Rouge Red", code: "#B71C1C" },
      { name: "Earthy Tan", code: "#8D6E63" },
      { name: "Noir Black", code: "#222222" },
    ],
    stockStatus: "In Stock",
    description:
      "Structured elegance. The Saffiano Leather handbag is details-driven, combining cross-hatch leather textures with gold-toned metal lettering. Equipped with an adjustable, removable leather shoulder strap.",
    materialInfo: "100% Saffiano Calfskin Leather. Made in Italy.",
    features: [
      "Double leather handle",
      "Detachable shoulder strap",
      "Two external zip pockets",
      "Prada logo nylon lining",
    ],
    isNew: true,
    isBestseller: false,
    isTrending: true,
    isSale: true,
  },
  {
    id: 4,
    name: "Valerie Stiletto Heels in Patent Rose",
    brand: "Valentino",
    category: "Shoes",
    categoryId: "shoes",
    price: 950,
    rating: 4.6,
    reviewCount: 38,
    images: [
      "https://cdn-images.farfetch-contents.com/33/22/88/73/33228873_64011131_1000.jpg",
      "https://cdn-images.farfetch-contents.com/33/22/88/73/33228873_64111579_1000.jpg",
    ],
    sizes: ["36", "37", "38", "39", "40"],
    colors: [
      { name: "Patent Rose", code: "#FFCDD2" },
      { name: "Crimson Red", code: "#D32F2F" },
    ],
    stockStatus: "In Stock",
    description:
      "Command attention in the stunning Valerie heels. Defined by clean patent lines and signature Valentino metallic studs along the foot strap. Offers a moderate 85mm heel that fuses elegance with balance.",
    materialInfo: "100% Calf Leather Upper and Sole. Made in Italy.",
    features: [
      "85mm stiletto heel",
      "Adjustable buckle ankle strap",
      "Leather covered studs",
      "Nonslip padded sole",
    ],
    isNew: true,
    isBestseller: true,
    isTrending: false,
    isSale: false,
  },
  {
    id: 5,
    name: "Stella Diamond Link Necklace",
    brand: "Chanel",
    category: "Jewelry",
    categoryId: "jewelry",
    price: 5400,
    rating: 5.0,
    reviewCount: 15,
    images: [
      "https://cdn-images.farfetch-contents.com/33/40/59/09/33405909_65791732_1000.jpg",
      "https://cdn-images.farfetch-contents.com/33/40/59/09/33405909_65791743_1000.jpg",
    ],
    sizes: ["One Size"],
    colors: [
      { name: "18k Yellow Gold", code: "#FFD700" },
      { name: "Platinum White", code: "#E0E0E0" },
    ],
    stockStatus: "Low Stock",
    description:
      "This masterfully crafted link necklace houses individually set round-cut diamonds inside an 18-karat yellow gold frame. The interlocking aesthetic captures light beautifully from every angle.",
    materialInfo: "18k Gold. Total weight of diamonds: 1.45 carats.",
    features: [
      "Lobster clasp with safety catch",
      "Chain length 42cm",
      "Accompanied by Certificate of Authenticity",
      "Velvet gift box included",
    ],
    isNew: false,
    isBestseller: false,
    isTrending: true,
    isSale: false,
  },
  {
    id: 6,
    name: "Elysian Rose Gold Watch",
    brand: "Chanel",
    category: "Watches",
    categoryId: "jewelry",
    price: 4500,
    discountPrice: 3950,
    rating: 4.8,
    reviewCount: 22,
    images: [
      "https://cdn-images.farfetch-contents.com/33/40/52/67/33405267_65431325_1000.jpg",
      "https://cdn-images.farfetch-contents.com/33/40/52/67/33405267_65431329_1000.jpg",
    ],
    sizes: ["One Size"],
    colors: [{ name: "Rose Gold", code: "#BCAAA4" }],
    stockStatus: "In Stock",
    description:
      "Fusing horological precision with high fashion, the Elysian features a rose gold alloy case, mineral scratch-resistant glass, and dial elements crafted with Mother of Pearl.",
    materialInfo: "Stainless steel back. Rose Gold plating. Quartz movement.",
    features: [
      "Water resistant to 30m",
      "Fold-over clasp",
      "Mother of Pearl dial",
      "Sapphire crystal face",
    ],
    isNew: true,
    isBestseller: false,
    isTrending: false,
    isSale: true,
  },
  {
    id: 7,
    name: "Serena Oversized Acetate Sunglasses",
    brand: "Gucci",
    category: "Sunglasses",
    categoryId: "jewelry",
    price: 490,
    rating: 4.5,
    reviewCount: 67,
    images: [
      "https://cdn-images.farfetch-contents.com/33/40/52/67/33405267_65431329_1000.jpg",
    ],
    sizes: ["One Size"],
    colors: [
      { name: "Tortoiseshell", code: "#5D4037" },
      { name: "Gloss Black", code: "#000000" },
    ],
    stockStatus: "In Stock",
    description:
      "An injection of retro glamour. The Serena sunglasses feature an oversized square frame, tinted brown gradient lenses, and iconic interlocking G accents on the temples.",
    materialInfo: "100% Acetate. 100% UVA/UVB protection.",
    features: [
      "Gucci signature print at lens edge",
      "Include hard velvet case",
      "Made in Italy",
    ],
    isNew: false,
    isBestseller: true,
    isTrending: false,
    isSale: false,
  },
  {
    id: 8,
    name: "Pleated Satin A-Line Skirt",
    brand: "Prada",
    category: "Skirts",
    categoryId: "skirts",
    price: 890,
    rating: 4.6,
    reviewCount: 31,
    images: [
      "https://cdn-images.farfetch-contents.com/33/40/42/54/33404254_65395485_1000.jpg",
    ],
    sizes: ["XS", "S", "M", "L"],
    colors: [
      { name: "Emerald Green", code: "#00695C" },
      { name: "Champagne Gold", code: "#FFE082" },
    ],
    stockStatus: "In Stock",
    description:
      "Flowing with elegance, this pleated A-line skirt is crafted from thick satin that catches the light in motion. Features an elasticized waistband for comfort and structure.",
    materialInfo: "100% Polyester Satin. Hand wash cold or dry clean.",
    features: [
      "High-waisted fit",
      "Knife pleats throughout",
      "Midi length hemline",
      "Invisible side zipper",
    ],
    isNew: false,
    isBestseller: false,
    isTrending: false,
    isSale: false,
  },
  {
    id: 9,
    name: "Organic Cotton Cropped Hoodie",
    brand: "Gucci",
    category: "Hoodies",
    categoryId: "activewear",
    price: 680,
    rating: 4.4,
    reviewCount: 19,
    images: [
      "https://bokitta.com/cdn/shop/files/2-PIECE-ABAYA-DRESS-SET-Hazel_0000_IMG-8214_jpg.jpg?v=1739282976&width=1080",
      "https://bokitta.com/cdn/shop/files/2-PIECE-ABAYA-DRESS-SET-Hazel_0002_IMG-8195_jpg.jpg?v=1751019632&width=1080",
    ],
    sizes: ["S", "M", "L"],
    colors: [
      { name: "Sage Green", code: "#C8E6C9" },
      { name: "Heather Grey", code: "#B0BEC5" },
    ],
    stockStatus: "In Stock",
    description:
      "Designed for ultimate luxury lounging, this hoodie features heavy organic cotton fleece, drop shoulders, and a raw cropped hem for modern urban appeal.",
    materialInfo: "100% Organic Cotton. Made in Italy.",
    features: [
      "Raw hem detail",
      "Embroidered Gucci script logo",
      "Adjustable drawstring hood",
    ],
    isNew: false,
    isBestseller: false,
    isTrending: true,
    isSale: false,
  },
  {
    id: 10,
    name: "Retinol Gold Radiance Serum",
    brand: "Dior",
    category: "Skincare",
    categoryId: "skincare",
    price: 220,
    discountPrice: 190,
    rating: 4.9,
    reviewCount: 112,
    images: [
      "https://bokitta.com/cdn/shop/files/2-PIECE-ABAYA-DRESS-SET-Hazel_0007_IMG-8236_jpg.jpg?v=1751019632&width=1080",
      "https://bokitta.com/cdn/shop/files/Features_A4-09.jpg?v=1751019632&width=1080",
    ],
    sizes: ["50ml"],
    colors: [{ name: "Gold Liquid", code: "#FFF59D" }],
    stockStatus: "In Stock",
    description:
      "Infused with gold leaf flakes and 2.5% active retinol, this luxury serum reduces the appearance of fine lines, hydrates deeply, and yields a radiant golden glow.",
    materialInfo: "Dermatologist tested. Paraben-free, cruelty-free.",
    features: [
      "2.5% active retinol complex",
      "24k gold flakes",
      "Hyaluronic acid base",
    ],
    isNew: true,
    isBestseller: true,
    isTrending: true,
    isSale: true,
  },
];

export const INSTAGRAM_PHOTOS = [
  "https://bokitta.com/cdn/shop/files/2-PIECE-ABAYA-DRESS-SET-Stone_0007_IMG-8229_jpg_ad0b4665-f406-44d2-9746-3f80787f93c6.jpg?v=1751019632&width=1080",
  "https://bokitta.com/cdn/shop/files/2-PIECE-ABAYA-DRESS-SET-Hazel_0002_IMG-8195_jpg.jpg?v=1751019632&width=1080",
  "https://bokitta.com/cdn/shop/files/Haya-Sets-Catalog-Updated-21.jpg?v=1771483091&width=1080",
  "https://bokitta.com/cdn/shop/files/2-PIECE-ABAYA-DRESS-SET-Hazel_0000_IMG-8214_jpg.jpg?v=1739282976&width=1080",
  "https://images.unsplash.com/photo-1583391265517-35bbdad01209?w=600&auto=format&fit=crop&q=80",
  "https://bokitta.com/cdn/shop/files/Haya-Sets-Catalog-17.jpg?v=1771483091&width=1080"
];

export const REVIEWS = [
  {
    id: 1,
    name: "Sophia Loren",
    rating: 5,
    comment:
      "The Aurelia dress is absolute perfection. The silk feels like water against my skin. Worth every penny!",
    role: "Verified Buyer",
    avatar:
      "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&auto=format&fit=crop&q=80",
  },
  {
    id: 2,
    name: "Alexandra D.",
    rating: 5,
    comment:
      "Exceptional service and exquisite quality. The Dior blazer structured fit is incredibly flattering.",
    role: "VIP Member",
    avatar:
      "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&auto=format&fit=crop&q=80",
  },
  {
    id: 3,
    name: "Charlotte K.",
    rating: 4,
    comment:
      "Stunning stiletto heels! Felt so comfortable wearing them all evening. Highly recommend Valentino.",
    role: "Verified Buyer",
    avatar:
      "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100&auto=format&fit=crop&q=80",
  },
];

export const BLOG_POSTS = [
  {
    id: 1,
    title:
      "The Autumn Silk Renaissance: How Wrap Dresses Are Shaping Haute Couture",
    date: "July 28, 2026",
    image:
      "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?w=600&auto=format&fit=crop&q=80",
    summary:
      "Explore the return of fluid, drape-heavy designs that prioritize silhouette, comfort, and sustainable mulberry silk production.",
    author: "Eleanor Vance",
  },
  {
    id: 2,
    title:
      "Tailored Luxury: The Art of Layering Double-Breasted Blazers This Season",
    date: "July 15, 2026",
    image:
      "https://images.unsplash.com/photo-1539109136881-3be0616acf4b?w=600&auto=format&fit=crop&q=80",
    summary:
      "Master the classic-meets-contemporary aesthetics by pairing double-breasted wool blazers with casual knits and structured accessories.",
    author: "Vittoria Rossi",
  },
  {
    id: 3,
    title:
      "Minimalist Accessories: Finding Elegance in the Fine Details of Gold Linkage",
    date: "June 30, 2026",
    image:
      "https://images.unsplash.com/photo-1605100804763-247f67b3557e?w=600&auto=format&fit=crop&q=80",
    summary:
      "A look into high-carat jewelry trends that amplify low-key fashion statement, focusing on delicate link necklaces and rose gold watches.",
    author: "Camille Dubois",
  },
];


