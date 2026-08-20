import { getRealProductImage } from '../utils/imageFallback';

// 50 Curated Hero Products
const CURATED = [
  // CeraVe Skincare
  { id:1, name:"CeraVe Hydrating Facial Cleanser 236ml", brand:"CeraVe", category:"Skincare", subcategory:"Face Wash & Cleansers", price:3250, orig:4062, disc:20, rating:4.8, reviews:512, bs:true, hd:true, isNew:false, desc:"Enriched with 3 essential ceramides and hyaluronic acid to restore skin barrier." },
  { id:2, name:"CeraVe Foaming Facial Cleanser 473ml", brand:"CeraVe", category:"Skincare", subcategory:"Face Wash & Cleansers", price:4850, orig:6062, disc:20, rating:4.9, reviews:620, bs:true, hd:true, isNew:true, desc:"Deep cleansing foaming gel formula for normal to oily skin." },
  { id:3, name:"CeraVe SA Smoothing Cleanser with Salicylic Acid", brand:"CeraVe", category:"Skincare", subcategory:"Face Wash & Cleansers", price:3990, orig:4987, disc:20, rating:4.7, reviews:390, bs:false, hd:true, isNew:false, desc:"Gently exfoliates dry, rough & bumpy skin while respecting skin barrier." },
  { id:4, name:"CeraVe Moisturizing Cream for Dry Skin 340g", brand:"CeraVe", category:"Skincare", subcategory:"Moisturizers & Creams", price:4200, orig:5250, disc:20, rating:4.8, reviews:445, bs:true, hd:true, isNew:false, desc:"Rich, non-greasy moisturizing cream with 24-hour hydration technology." },
  { id:5, name:"CeraVe AM Facial Moisturizing Lotion SPF 30", brand:"CeraVe", category:"Skincare", subcategory:"Sunscreen & Sun Protection", price:4490, orig:5612, disc:20, rating:4.7, reviews:310, bs:true, hd:true, isNew:false, desc:"Broad spectrum SPF 30 moisturizer with niacinamide and ceramides." },
  { id:6, name:"CeraVe PM Facial Moisturizing Lotion 89ml", brand:"CeraVe", category:"Skincare", subcategory:"Moisturizers & Creams", price:4190, orig:5237, disc:20, rating:4.6, reviews:285, bs:false, hd:true, isNew:false, desc:"Ultra-lightweight night moisturizer that helps repair skin overnight." },
  { id:7, name:"CeraVe Resurfacing Retinol Serum 30ml", brand:"CeraVe", category:"Skincare", subcategory:"Serums & Treatments", price:5800, orig:7250, disc:20, rating:4.8, reviews:220, bs:true, hd:true, isNew:true, desc:"Reduces post-acne marks and minimizes pores with encapsulated retinol." },
  { id:8, name:"CeraVe Eye Repair Cream for Dark Circles 14ml", brand:"CeraVe", category:"Skincare", subcategory:"Eye Care & Serums", price:3650, orig:4562, disc:20, rating:4.5, reviews:180, bs:false, hd:false, isNew:false, desc:"Visibly reduces dark circles and puffiness around sensitive eye area." },

  // The Ordinary Skincare
  { id:9, name:"The Ordinary Niacinamide 10% + Zinc 1% 30ml", brand:"The Ordinary", category:"Skincare", subcategory:"Serums & Treatments", price:1950, orig:2437, disc:20, rating:4.7, reviews:890, bs:true, hd:true, isNew:false, desc:"High-strength vitamin and mineral blemish formula for oil control." },
  { id:10, name:"The Ordinary Hyaluronic Acid 2% + B5 30ml", brand:"The Ordinary", category:"Skincare", subcategory:"Serums & Treatments", price:2250, orig:2812, disc:20, rating:4.8, reviews:760, bs:true, hd:true, isNew:false, desc:"Multi-depth hydration support with 5 forms of hyaluronic acid." },
  { id:11, name:"The Ordinary AHA 30% + BHA 2% Peeling Solution 30ml", brand:"The Ordinary", category:"Skincare", subcategory:"Serums & Treatments", price:2450, orig:3062, disc:20, rating:4.6, reviews:640, bs:true, hd:true, isNew:false, desc:"10-minute exfoliating facial solution for enhanced radiance and clarity." },
  { id:12, name:"The Ordinary Glycolic Acid 7% Toning Solution 240ml", brand:"The Ordinary", category:"Skincare", subcategory:"Toners & Mists", price:3450, orig:4312, disc:20, rating:4.5, reviews:520, bs:false, hd:true, isNew:false, desc:"Alpha hydroxy acid toner for improved skin texture." },
  { id:13, name:"The Ordinary Caffeine Solution 5% + EGCG 30ml", brand:"The Ordinary", category:"Skincare", subcategory:"Eye Care & Serums", price:2150, orig:2687, disc:20, rating:4.4, reviews:430, bs:false, hd:false, isNew:false, desc:"Reduces look of eye contour pigmentation and puffiness." },
  { id:14, name:"The Ordinary Salicylic Acid 2% Solution 30ml", brand:"The Ordinary", category:"Skincare", subcategory:"Serums & Treatments", price:2350, orig:2937, disc:20, rating:4.5, reviews:370, bs:false, hd:true, isNew:true, desc:"Targeted blemish treatment serum formulated for acne-prone skin." },
  { id:15, name:"The Ordinary Retinol 0.5% in Squalane 30ml", brand:"The Ordinary", category:"Skincare", subcategory:"Serums & Treatments", price:2650, orig:3312, disc:20, rating:4.6, reviews:310, bs:true, hd:false, isNew:false, desc:"Water-free solution containing 0.5% pure retinol for fine line care." },
  { id:16, name:"The Ordinary Natural Moisturizing Factors + HA 100ml", brand:"The Ordinary", category:"Skincare", subcategory:"Moisturizers & Creams", price:2950, orig:3687, disc:20, rating:4.5, reviews:280, bs:false, hd:false, isNew:false, desc:"Surface hydration formula with amino acids and dermal lipids." },

  // K-Beauty — Cosrx
  { id:17, name:"Cosrx Advanced Snail 96 Mucin Power Essence 100ml", brand:"Cosrx", category:"K-Beauty", subcategory:"Snail Mucin Care", price:4250, orig:5312, disc:20, rating:4.9, reviews:980, bs:true, hd:true, isNew:false, desc:"Lightweight essence absorbs quickly to give skin a natural glow." },
  { id:18, name:"Cosrx Advanced Snail 92 All In One Cream 100g", brand:"Cosrx", category:"K-Beauty", subcategory:"Snail Mucin Care", price:4650, orig:5812, disc:20, rating:4.8, reviews:720, bs:true, hd:true, isNew:false, desc:"Nourishing tube cream that soothens sensitized skin post breakout." },
  { id:19, name:"Cosrx Low pH Good Morning Gel Cleanser 150ml", brand:"Cosrx", category:"K-Beauty", subcategory:"K-Beauty Cleansing Oils", price:2950, orig:3687, disc:20, rating:4.7, reviews:560, bs:false, hd:true, isNew:false, desc:"Gentle gel cleanser maintaining optimal skin pH balance." },
  { id:20, name:"Cosrx BHA Blackhead Power Liquid 100ml", brand:"Cosrx", category:"K-Beauty", subcategory:"Heartleaf Soothing Toners", price:4450, orig:5562, disc:20, rating:4.7, reviews:480, bs:true, hd:true, isNew:false, desc:"Exfoliating liquid toner targeting stubborn blackheads and clogged pores." },
  { id:21, name:"Cosrx Aloe Soothing Sun Cream SPF50+ PA+++", brand:"Cosrx", category:"K-Beauty", subcategory:"Korean Sunscreen SPF50+", price:3850, orig:4812, disc:20, rating:4.8, reviews:410, bs:true, hd:true, isNew:true, desc:"Moisturizing sun cream formulated with aloe leaf extract." },

  // K-Beauty — Anua
  { id:22, name:"Anua Heartleaf 77% Soothing Toner 250ml", brand:"Anua", category:"K-Beauty", subcategory:"Heartleaf Soothing Toners", price:4950, orig:6187, disc:20, rating:4.9, reviews:740, bs:true, hd:true, isNew:true, desc:"Korea's viral #1 soothing toner infused with 77% heartleaf extract." },
  { id:23, name:"Anua Heartleaf Pore Control Cleansing Oil 200ml", brand:"Anua", category:"K-Beauty", subcategory:"K-Beauty Cleansing Oils", price:4850, orig:6062, disc:20, rating:4.8, reviews:380, bs:false, hd:true, isNew:false, desc:"Deep cleansing oil effective for removing waterproof makeup & sebum." },
  { id:24, name:"Anua Niacinamide 10% + TXA 4% Dark Spot Serum 30ml", brand:"Anua", category:"K-Beauty", subcategory:"Korean Serums & Essences", price:5450, orig:6812, disc:20, rating:4.8, reviews:290, bs:true, hd:true, isNew:true, desc:"Targeted spot treatment correcting hyperpigmentation and acne scars." },
  { id:25, name:"Anua Heartleaf 70% Intense Calming Cream 50ml", brand:"Anua", category:"K-Beauty", subcategory:"Sheet Masks & Packs", price:4750, orig:5937, disc:20, rating:4.7, reviews:240, bs:false, hd:false, isNew:false, desc:"Intense calming moisture cream strengthening sensitive skin barriers." },

  // K-Beauty — Beauty of Joseon
  { id:26, name:"Beauty of Joseon Relief Sun Rice + Probiotics SPF50+", brand:"Beauty of Joseon", category:"K-Beauty", subcategory:"Korean Sunscreen SPF50+", price:3950, orig:4937, disc:20, rating:4.9, reviews:830, bs:true, hd:true, isNew:true, desc:"Organic lightweight cream sunscreen with 30% rice extract." },
  { id:27, name:"Beauty of Joseon Dynasty Cream 50ml", brand:"Beauty of Joseon", category:"K-Beauty", subcategory:"Sheet Masks & Packs", price:4450, orig:5562, disc:20, rating:4.8, reviews:510, bs:true, hd:false, isNew:false, desc:"Luxurious Hanbang moisture cream enriched with ginseng and orchid." },
  { id:28, name:"Beauty of Joseon Revive Eye Serum Ginseng + Retinal", brand:"Beauty of Joseon", category:"K-Beauty", subcategory:"Korean Serums & Essences", price:4250, orig:5312, disc:20, rating:4.7, reviews:320, bs:false, hd:false, isNew:false, desc:"Smoothing retinal eye cream targeting fine lines around eyes." },
  { id:29, name:"Beauty of Joseon Glow Serum Propolis + Niacinamide 30ml", brand:"Beauty of Joseon", category:"K-Beauty", subcategory:"Korean Serums & Essences", price:3850, orig:4812, disc:20, rating:4.7, reviews:410, bs:true, hd:true, isNew:false, desc:"Honey-like serum refining pores for acne-prone skin." },

  // L'Oreal
  { id:30, name:"L'Oreal Paris Revitalift 1.5% Hyaluronic Acid Serum 30ml", brand:"L'Oreal Paris", category:"Skincare", subcategory:"Serums & Treatments", price:4490, orig:5612, disc:20, rating:4.8, reviews:380, bs:true, hd:true, isNew:false, desc:"Dermatologist-validated serum providing 47% visible wrinkle reduction." },
  { id:31, name:"L'Oreal Paris Infallible Foundation 24H Fresh Wear", brand:"L'Oreal Paris", category:"Makeup & Nails", subcategory:"Foundations & BB Creams", price:3850, orig:4812, disc:20, rating:4.5, reviews:290, bs:true, hd:false, isNew:false, desc:"Lightweight full-coverage foundation resistant to sweat and transfer." },
  { id:32, name:"L'Oreal Paris Lash Paradise Waterproof Mascara Black", brand:"L'Oreal Paris", category:"Makeup & Nails", subcategory:"Mascaras & Eyeliners", price:2750, orig:3437, disc:20, rating:4.6, reviews:420, bs:true, hd:true, isNew:false, desc:"Volumizing mascara giving intense lash length and feather-soft volume." },
  { id:33, name:"L'Oreal Elseve Hyaluron Moisture Shampoo 400ml", brand:"L'Oreal Paris", category:"Hair Care", subcategory:"Shampoos", price:1850, orig:2312, disc:20, rating:4.4, reviews:310, bs:false, hd:false, isNew:false, desc:"72-hour moisture plump shampoo formulated with hyaluronic acid." },
  { id:34, name:"L'Oreal Extraordinary Oil Hair Serum 100ml", brand:"L'Oreal Paris", category:"Hair Care", subcategory:"Hair Serums & Oils", price:2950, orig:3687, disc:20, rating:4.6, reviews:250, bs:true, hd:false, isNew:false, desc:"Luxurious hair oil transforming dry hair into silky smooth shine." },

  // Maybelline
  { id:35, name:"Maybelline Fit Me Matte + Poreless Liquid Foundation", brand:"Maybelline New York", category:"Makeup & Nails", subcategory:"Foundations & BB Creams", price:2450, orig:3062, disc:20, rating:4.6, reviews:450, bs:true, hd:true, isNew:false, desc:"Oil-free pore-minimizing liquid foundation available in 40 shades." },
  { id:36, name:"Maybelline SuperStay Matte Ink Liquid Lipstick", brand:"Maybelline New York", category:"Makeup & Nails", subcategory:"Lipsticks & Lip Tints", price:2250, orig:2812, disc:20, rating:4.5, reviews:380, bs:true, hd:false, isNew:false, desc:"16-hour long-lasting matte liquid lipstick with precision arrow applicator." },
  { id:37, name:"Maybelline Instant Age Rewind Eraser Concealer", brand:"Maybelline New York", category:"Makeup & Nails", subcategory:"Concealers & Primers", price:2350, orig:2937, disc:20, rating:4.4, reviews:310, bs:false, hd:false, isNew:false, desc:"Multi-use concealer sponge tip erasing dark circles and red spots." },
  { id:38, name:"Maybelline Lash Sensational Sky High Mascara", brand:"Maybelline New York", category:"Makeup & Nails", subcategory:"Mascaras & Eyeliners", price:2850, orig:3562, disc:20, rating:4.7, reviews:540, bs:true, hd:true, isNew:true, desc:"Limitless length mascara infused with bamboo extract and fibers." },
  { id:39, name:"Maybelline Hyper Easy Liquid Eyeliner Pen Matte", brand:"Maybelline New York", category:"Makeup & Nails", subcategory:"Mascaras & Eyeliners", price:1950, orig:2437, disc:20, rating:4.5, reviews:270, bs:false, hd:false, isNew:false, desc:"Flex tip liquid liner pen delivering smooth skip-free lines." },

  // Nivea & Men's Care
  { id:40, name:"Nivea Soft Refreshingly Soft Moisturizing Cream 200ml", brand:"Nivea", category:"Personal Care", subcategory:"Body Lotions", price:1250, orig:1562, disc:20, rating:4.5, reviews:680, bs:true, hd:false, isNew:false, desc:"All-purpose moisturizing cream with Jojoba oil & Vitamin E." },
  { id:41, name:"Nivea Body Milk Intense Moisture Dry Skin 400ml", brand:"Nivea", category:"Personal Care", subcategory:"Body Lotions", price:1850, orig:2312, disc:20, rating:4.4, reviews:490, bs:false, hd:false, isNew:false, desc:"48-hour deep moisture body lotion for smooth soft skin." },
  { id:42, name:"Nivea Sun Protect & Moisture Lotion SPF 50 200ml", brand:"Nivea", category:"Skincare", subcategory:"Sunscreen & Sun Protection", price:3250, orig:4062, disc:20, rating:4.5, reviews:310, bs:false, hd:false, isNew:false, desc:"Water resistant sun protection lotion preventing UV sunburn." },
  { id:43, name:"Nivea Men Deep Impact Charcoal Face Wash 100g", brand:"Nivea", category:"Men's Care", subcategory:"Men's Face Wash", price:990, orig:1237, disc:20, rating:4.4, reviews:380, bs:false, hd:false, isNew:false, desc:"Charcoal black carbon face wash clearing oil and impurities." },
  { id:44, name:"CeraVe Men's Hydrating Face & Body Lotion 250ml", brand:"CeraVe", category:"Men's Care", subcategory:"Men's Moisturizers", price:2950, orig:3687, disc:20, rating:4.7, reviews:290, bs:true, hd:false, isNew:true, desc:"All-day men's hydration with essential ceramides & niacinamide." },
  { id:45, name:"L'Oreal Men Expert Barber Club Beard Oil 30ml", brand:"L'Oreal Paris", category:"Men's Care", subcategory:"Beard Care & Oils", price:2450, orig:3062, disc:20, rating:4.6, reviews:210, bs:true, hd:true, isNew:false, desc:"Rich cedarwood beard oil softening facial hair and conditioning skin." },

  // Garnier & Laneige
  { id:46, name:"Garnier Micellar Cleansing Water All-in-1 400ml", brand:"Garnier", category:"Skincare", subcategory:"Face Wash & Cleansers", price:1650, orig:2062, disc:20, rating:4.5, reviews:590, bs:true, hd:false, isNew:false, desc:"Gentle makeup remover cleansing face, eyes, and lips in one swipe." },
  { id:47, name:"Garnier Bright Complete Vitamin C Booster Serum 30ml", brand:"Garnier", category:"Skincare", subcategory:"Serums & Treatments", price:2250, orig:2812, disc:20, rating:4.4, reviews:430, bs:false, hd:false, isNew:false, desc:"Fades dark spots in 3 days with 30x Vitamin C concentrate." },
  { id:48, name:"Laneige Lip Sleeping Mask Berry 20g", brand:"Laneige", category:"Skincare", subcategory:"Lip Treatments", price:3950, orig:4937, disc:20, rating:4.9, reviews:870, bs:true, hd:true, isNew:false, desc:"Overnight lip mask sloughing away dead skin cells for plump lips." },
  { id:49, name:"Laneige Water Sleeping Mask Lavender 70ml", brand:"Laneige", category:"K-Beauty", subcategory:"Sheet Masks & Packs", price:5450, orig:6812, disc:20, rating:4.8, reviews:540, bs:true, hd:true, isNew:false, desc:"Overnight gel mask that replenishes moisture while you sleep." },
  { id:50, name:"Laneige Water Bank Blue Hyaluronic Cream 50ml", brand:"Laneige", category:"Skincare", subcategory:"Moisturizers & Creams", price:6900, orig:8625, disc:20, rating:4.7, reviews:320, bs:false, hd:false, isNew:true, desc:"Deep-sea hyaluronic acid moisturizer delivering lasting glass skin effect." },
];

const BRANDS = ["CeraVe","The Ordinary","L'Oreal Paris","Maybelline New York","Cosrx","Anua","Beauty of Joseon","Nivea","Garnier","Laneige"];
const CAT_LIST = [
  { cat:"Skincare", sub:"Serums & Treatments" },
  { cat:"Skincare", sub:"Face Wash & Cleansers" },
  { cat:"Skincare", sub:"Moisturizers & Creams" },
  { cat:"Skincare", sub:"Toners & Mists" },
  { cat:"Skincare", sub:"Sunscreen & Sun Protection" },
  { cat:"K-Beauty", sub:"Snail Mucin Care" },
  { cat:"K-Beauty", sub:"Heartleaf Soothing Toners" },
  { cat:"K-Beauty", sub:"Korean Serums & Essences" },
  { cat:"K-Beauty", sub:"Korean Sunscreen SPF50+" },
  { cat:"K-Beauty", sub:"Sheet Masks & Packs" },
  { cat:"Makeup & Nails", sub:"Foundations & BB Creams" },
  { cat:"Makeup & Nails", sub:"Lipsticks & Lip Tints" },
  { cat:"Makeup & Nails", sub:"Mascaras & Eyeliners" },
  { cat:"Makeup & Nails", sub:"Blushes & Highlighters" },
  { cat:"Makeup & Nails", sub:"Nail Care & Polish" },
  { cat:"Hair Care", sub:"Shampoos" },
  { cat:"Hair Care", sub:"Conditioners" },
  { cat:"Hair Care", sub:"Hair Serums & Oils" },
  { cat:"Hair Care", sub:"Hair Masks & Treatments" },
  { cat:"Fragrance", sub:"Perfumes & Eau De Parfum" },
  { cat:"Fragrance", sub:"Body Mists" },
  { cat:"Fragrance", sub:"Deodorants & Body Sprays" },
  { cat:"Personal Care", sub:"Body Lotions" },
  { cat:"Personal Care", sub:"Shower Gels & Washes" },
  { cat:"Men's Care", sub:"Men's Face Wash" },
  { cat:"Men's Care", sub:"Beard Care & Oils" },
  { cat:"Men's Care", sub:"Men's Moisturizers" },
];

const ADJECTIVES = [
  "Ultra Hydrating","Advanced Repair","Radiance Glow","Purifying Deep",
  "Gentle Soothing","Restorative Night","Clinical Strength","Daily Defense",
  "Silk Smooth","Intense Moisture","Pro-Vitamin","Barrier Restore",
  "Glass Skin","Brightening","Anti-Aging","Oil Control","Pore Refining",
  "Plumping Hyaluronic","Nourishing Botanical","Reviving Peptide",
];
const FORMS = ["50ml","100ml","150ml","200ml","250ml","30ml","75g","100g","200g","400ml","7ml","15ml","30g"];
const BASE_PRICES = [990,1250,1650,1850,2250,2450,2990,3450,3950,4250,4990,5450,5800,6900];

const filler = [];
let fid = 51;
for (let i = 0; fid <= 200; i++) {
  const { cat, sub } = CAT_LIST[i % CAT_LIST.length];
  const brand = BRANDS[i % BRANDS.length];
  const adj = ADJECTIVES[i % ADJECTIVES.length];
  const form = FORMS[i % FORMS.length];
  const price = BASE_PRICES[i % BASE_PRICES.length];
  const disc = [0,0,0,10,15,20][i % 6];
  const orig = disc > 0 ? Math.round(price * (1 + disc / 100)) : price;
  const uniqueName = `${brand} ${adj} ${sub.split(" ")[0]} ${form}`;
  
  filler.push({
    id: fid,
    name: uniqueName,
    brand,
    category: cat,
    subcategory: sub,
    price,
    original_price: orig,
    discount_percentage: disc,
    rating: parseFloat((4.3 + (i % 7) * 0.08).toFixed(1)),
    review_count: 18 + i * 5,
    is_bestseller: disc >= 15,
    is_hot_deal: disc >= 20,
    is_new: i % 6 === 0,
    in_stock: true,
    sku: `TG-${cat.slice(0,3).toUpperCase()}-${String(fid).padStart(3,"0")}`,
    image: getRealProductImage(uniqueName, cat, fid),
    description: `Authentic ${cat} product by ${brand}. Clinically tested for all skin types.`,
  });
  fid++;
}

export const FALLBACK_PRODUCTS = [
  ...CURATED.map((p) => ({
    id: p.id,
    name: p.name,
    brand: p.brand,
    category: p.category,
    subcategory: p.subcategory,
    price: p.price,
    original_price: p.orig,
    discount_percentage: p.disc,
    rating: p.rating,
    review_count: p.reviews,
    is_bestseller: p.bs,
    is_hot_deal: p.hd,
    is_new: p.isNew,
    in_stock: true,
    sku: `TG-${p.category.slice(0,3).toUpperCase()}-${String(p.id).padStart(3,"0")}`,
    image: getRealProductImage(p.name, p.category, p.id),
    description: p.desc,
  })),
  ...filler,
];
