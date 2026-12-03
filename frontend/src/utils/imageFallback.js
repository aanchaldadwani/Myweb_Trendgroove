// Offline product image mappings
// All image paths are local files inside:
// frontend/public/offline-images/

const REAL_IMAGES = {
  // CeraVe
  "CeraVe Hydrating Facial Cleanser": "./offline-images/b2dedcaa18fddfe0aeaa.jpg",
  "CeraVe Foaming Facial Cleanser": "./offline-images/dfff1a4c0395c91a231b.jpg",
  "CeraVe Moisturizing Cream": "./offline-images/aedcb02e481b6741dba1.jpg",
  "CeraVe AM Facial Moisturizing": "./offline-images/08155d1d73c5d911ab1c.jpg",
  "CeraVe PM Facial Moisturizing": "./offline-images/625895dc4e34bb6788e8.jpg",
  "CeraVe Resurfacing Retinol": "./offline-images/b0eea4df86f676bb0edd.jpg",
  "CeraVe Eye Repair": "./offline-images/7519a65e2794962482b6.jpg",
  "CeraVe SA Smoothing": "./offline-images/2d3410f80a23379b4a66.jpg",

  // The Ordinary
  "The Ordinary Niacinamide": "./offline-images/95c59a06d9adde03b461.jpg",
  "The Ordinary Hyaluronic Acid": "./offline-images/84a071fbb51a6dc10ad7.jpg",
  "The Ordinary AHA 30%": "./offline-images/95c59a06d9adde03b461.jpg",
  "The Ordinary Glycolic Acid": "./offline-images/84a071fbb51a6dc10ad7.jpg",
  "The Ordinary Caffeine Solution": "./offline-images/a0446d2acde225d89404.jpg",
  "The Ordinary Salicylic Acid": "./offline-images/23d1ff4ead25fb1a5e9f.jpg",
  "The Ordinary Retinol": "./offline-images/109a1d5e29b7f00ecf3b.jpg",
  "The Ordinary Natural Moisturizing": "./offline-images/7b0f334b20a15ee63e3f.jpg",

  // COSRX
  "Cosrx Advanced Snail 96 Mucin": "./offline-images/8e41949aaf4cd8018a82.jpg",
  "Cosrx Advanced Snail 92 All In One": "./offline-images/833c0f79acf45a58ac13.jpg",
  "Cosrx Low pH Good Morning": "./offline-images/8e41949aaf4cd8018a82.jpg",
  "Cosrx BHA Blackhead": "./offline-images/dfff1a4c0395c91a231b.jpg",
  "Cosrx Aloe Soothing Sun": "./offline-images/08155d1d73c5d911ab1c.jpg",

  // Anua
  "Anua Heartleaf 77%": "./offline-images/c4a60711f854e529721f.jpg",
  "Anua Heartleaf Pore Control": "./offline-images/625895dc4e34bb6788e8.jpg",
  "Anua Niacinamide 10%": "./offline-images/95c59a06d9adde03b461.jpg",
  "Anua Heartleaf 70% Intense": "./offline-images/aef0558f4f6aeaf459b2.jpg",

  // Beauty of Joseon
  "Beauty of Joseon Relief Sun": "./offline-images/9fd08892ca6d5482659f.png",
  "Beauty of Joseon Dynasty Cream": "./offline-images/49eff7b6fb52f03a1224.jpg",
  "Beauty of Joseon Revive Eye": "./offline-images/a0446d2acde225d89404.jpg",
  "Beauty of Joseon Glow Serum": "./offline-images/b0eea4df86f676bb0edd.jpg",

  // L'Oréal Paris
  "L'Oreal Paris Revitalift": "./offline-images/aedcb02e481b6741dba1.jpg",
  "L'Oreal Paris Infallible Foundation": "./offline-images/90f5577111a3ca2a2c1d.jpg",
  "L'Oreal Paris Lash Paradise": "./offline-images/28e245ad73fe7a609b90.jpg",
  "L'Oreal Elseve Hyaluron": "./offline-images/6675d0c7c885b312508b.jpg",
  "L'Oreal Extraordinary Oil": "./offline-images/6675d0c7c885b312508b.jpg",

  // Maybelline
  "Maybelline Fit Me Matte": "./offline-images/7b0f334b20a15ee63e3f.jpg",
  "Maybelline SuperStay Matte Ink": "./offline-images/28e245ad73fe7a609b90.jpg",
  "Maybelline Instant Age Rewind": "./offline-images/112c43336ca4825272a1.jpg",
  "Maybelline Lash Sensational": "./offline-images/08155d1d73c5d911ab1c.jpg",
  "Maybelline Hyper Easy Liquid Eyeliner": "./offline-images/28e245ad73fe7a609b90.jpg",

  // NIVEA
  "Nivea Soft Refreshingly": "./offline-images/dfff1a4c0395c91a231b.jpg",
  "Nivea Body Milk Intense": "./offline-images/aef0558f4f6aeaf459b2.jpg",
  "Nivea Sun Protect": "./offline-images/9fd08892ca6d5482659f.png",
  "Nivea Men Deep Impact": "./offline-images/a0446d2acde225d89404.jpg",

  // Men's Care
  "Anua Gentle Soothing Perfumes": "./offline-images/f886a04395d47c0f03ec.jpg",
  "CeraVe Men's Hydrating Face & Body Lotion": "./offline-images/1cfc11e6ec7cab686bc5.jpg",
  "CeraVe Men's Hydrating": "./offline-images/1cfc11e6ec7cab686bc5.jpg",
  "L'Oreal Men Expert Barber Club Beard Oil": "./offline-images/6675d0c7c885b312508b.jpg",
  "L'Oreal Men Expert Barber Club": "./offline-images/6675d0c7c885b312508b.jpg",

  // Garnier & Laneige
  "Garnier Micellar Cleansing": "./offline-images/833c0f79acf45a58ac13.jpg",
  "Garnier Bright Complete Vitamin C": "./offline-images/23d1ff4ead25fb1a5e9f.jpg",
  "Laneige Lip Sleeping Mask": "./offline-images/95c59a06d9adde03b461.jpg",
  "Laneige Water Sleeping Mask": "./offline-images/c4a60711f854e529721f.jpg",
  "Laneige Water Bank Blue": "./offline-images/aedcb02e481b6741dba1.jpg"
};

// Category-level local image pools
const CATEGORY_IMAGE_POOLS = {
  Skincare: [
    "./offline-images/b2dedcaa18fddfe0aeaa.jpg",
    "./offline-images/aedcb02e481b6741dba1.jpg",
    "./offline-images/dfff1a4c0395c91a231b.jpg",
    "./offline-images/08155d1d73c5d911ab1c.jpg",
    "./offline-images/625895dc4e34bb6788e8.jpg",
    "./offline-images/b0eea4df86f676bb0edd.jpg",
    "./offline-images/7519a65e2794962482b6.jpg",
    "./offline-images/2d3410f80a23379b4a66.jpg",
    "./offline-images/84a071fbb51a6dc10ad7.jpg",
    "./offline-images/109a1d5e29b7f00ecf3b.jpg",
    "./offline-images/23d1ff4ead25fb1a5e9f.jpg",
    "./offline-images/aef0558f4f6aeaf459b2.jpg"
  ],

  "K-Beauty": [
    "./offline-images/8e41949aaf4cd8018a82.jpg",
    "./offline-images/833c0f79acf45a58ac13.jpg",
    "./offline-images/c4a60711f854e529721f.jpg",
    "./offline-images/9fd08892ca6d5482659f.png",
    "./offline-images/a0446d2acde225d89404.jpg",
    "./offline-images/49eff7b6fb52f03a1224.jpg",
    "./offline-images/8e41949aaf4cd8018a82.jpg",
    "./offline-images/95c59a06d9adde03b461.jpg"
  ],

  "Makeup & Nails": [
    "./offline-images/90f5577111a3ca2a2c1d.jpg",
    "./offline-images/28e245ad73fe7a609b90.jpg",
    "./offline-images/7b0f334b20a15ee63e3f.jpg",
    "./offline-images/28e245ad73fe7a609b90.jpg",
    "./offline-images/112c43336ca4825272a1.jpg",
    "./offline-images/08155d1d73c5d911ab1c.jpg",
    "./offline-images/b2dedcaa18fddfe0aeaa.jpg",
    "./offline-images/109a1d5e29b7f00ecf3b.jpg"
  ],

  "Hair Care": [
    "./offline-images/6675d0c7c885b312508b.jpg",
    "./offline-images/6675d0c7c885b312508b.jpg",
    "./offline-images/f6b44a8a56108abb6795.jpg",
    "./offline-images/e423755d8648ddfd9412.jpg",
    "./offline-images/7c7c74c4a44a474fd7ec.jpg",
    "./offline-images/8e1be44d07b3415ee23c.jpg"
  ],

  Fragrance: [
    "./offline-images/f886a04395d47c0f03ec.jpg",
    "./offline-images/003c995674a20e92e7d2.jpg",
    "./offline-images/f886a04395d47c0f03ec.jpg",
    "./offline-images/cb47ba7ce76c323b74ed.jpg",
    "./offline-images/003c995674a20e92e7d2.jpg",
    "./offline-images/cb47ba7ce76c323b74ed.jpg"
  ],

  "Personal Care": [
    "./offline-images/dfff1a4c0395c91a231b.jpg",
    "./offline-images/2d3410f80a23379b4a66.jpg",
    "./offline-images/b2dedcaa18fddfe0aeaa.jpg",
    "./offline-images/aef0558f4f6aeaf459b2.jpg",
    "./offline-images/625895dc4e34bb6788e8.jpg",
    "./offline-images/08155d1d73c5d911ab1c.jpg"
  ],

  "Men's Care": [
    "./offline-images/1cfc11e6ec7cab686bc5.jpg",
    "./offline-images/a0446d2acde225d89404.jpg",
    "./offline-images/b2dedcaa18fddfe0aeaa.jpg",
    "./offline-images/6675d0c7c885b312508b.jpg",
    "./offline-images/aedcb02e481b6741dba1.jpg",
    "./offline-images/dfff1a4c0395c91a231b.jpg"
  ]
};

// Local brand profile/logo images
const BRAND_LOGOS = {
  "CeraVe": "./offline-images/b53ab15481f497d931bb.jpg",
  "The Ordinary": "./offline-images/3d1c9350e82c5566b18e.jpg",
  "Cosrx": "./offline-images/767bac43778a018c9e65.jpg",
  "Beauty of Joseon": "./offline-images/c525479bbd17eb055129.png",
  "L'Oreal Paris": "./offline-images/15b4f1aeeaa7d4cd209e.png",
  "Maybelline New York": "./offline-images/944eb36a26d94b5d539e.webp",
  "Anua": "./offline-images/e0810c526bfce113b14c.jpg",
  "Nivea": "./offline-images/dacb9f527d5f2f33b463.png",
  "Garnier": "./offline-images/365973de459d2c9de7b4.jpg",
  "Laneige": "./offline-images/e4650e12f5a38d9124a3.jpg",
};

/**
 * Normalize brand names so variations like:
 * COSRX / Cosrx / cosrx
 * L'Oreal Paris / L’Oréal Paris / Loreal Paris
 * NIVEA / Nivea
 * are treated as the same brand.
 */
function normalizeBrandName(brandName = "") {
  return String(brandName)
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[’']/g, "")
    .replace(/\s+/g, " ")
    .trim()
    .toLowerCase();
}

/**
 * Brand aliases.
 */
const BRAND_ALIASES = {
  cerave: "CeraVe",

  "the ordinary": "The Ordinary",

  cosrx: "Cosrx",

  "beauty of joseon": "Beauty of Joseon",

  "loreal paris": "L'Oreal Paris",
  "l'oreal paris": "L'Oreal Paris",
  "l oreal paris": "L'Oreal Paris",

  "maybelline new york": "Maybelline New York",

  anua: "Anua",

  nivea: "Nivea",

  garnier: "Garnier",

  laneige: "Laneige"
};

/**
 * Get real/local product image by matching product name.
 */
export function getRealProductImage(
  name = "",
  category = "Skincare",
  id = 1
) {
  const productName = String(name).trim();

  for (const [key, url] of Object.entries(REAL_IMAGES)) {
    const normalizedKey = key.toLowerCase();
    const normalizedProductName = productName.toLowerCase();

    if (
      normalizedProductName.startsWith(normalizedKey) ||
      normalizedProductName.includes(
        normalizedKey.split(" ").slice(0, 3).join(" ")
      )
    ) {
      return url;
    }
  }

  const pool =
    CATEGORY_IMAGE_POOLS[category] ||
    CATEGORY_IMAGE_POOLS.Skincare;

  const numId =
    typeof id === "number"
      ? id
      : parseInt(id, 10) || 1;

  return pool[numId % pool.length];
}

/**
 * Get local brand logo/profile image.
 */
export function getBrandLogoSvg(brandName = "") {
  const normalized = normalizeBrandName(brandName);

  const canonicalBrand =
    BRAND_ALIASES[normalized] ||
    Object.keys(BRAND_LOGOS).find(
      (brand) => normalizeBrandName(brand) === normalized
    );

  if (canonicalBrand) {
    return BRAND_LOGOS[canonicalBrand];
  }

  return "./offline-images/8cd86d78c474794e94ef.jpg";
}

/**
 * Legacy alias kept for backward compatibility.
 */
export function getProductSvg(
  category,
  name = "",
  brand = "TrendGroove",
  id = 1
) {
  return getRealProductImage(name, category, id);
}

/**
 * Offline fallback image error handler for React <img>.
 */
export function handleImageError(
  e,
  category = "Skincare",
  brand = "TrendGroove",
  id = 1
) {
  if (!e?.target) {
    return;
  }

  e.target.onerror = null;

  const pool =
    CATEGORY_IMAGE_POOLS[category] ||
    CATEGORY_IMAGE_POOLS.Skincare;

  const numId =
    typeof id === "number"
      ? id
      : parseInt(id, 10) || 1;

  const currentSrc = e.target.src || "";

  const currentIdx = pool.findIndex((url) =>
    currentSrc.includes(
      url.split("?")[0].split("/").pop()
    )
  );

  const nextIdx =
    currentIdx >= 0
      ? (currentIdx + 1) % pool.length
      : numId % pool.length;

  e.target.src = pool[nextIdx];
}