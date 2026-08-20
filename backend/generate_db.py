import json
import sqlite3
import random

# Highfy top featured brands
BRANDS = ["CeraVe", "The Ordinary", "L'Oreal Paris", "Maybelline New York", "Cosrx", "Anua", "Beauty of Joseon", "Nivea", "Garnier", "Laneige"]

CATEGORIES = {
    "Skincare": [
        "Face Wash & Cleansers",
        "Serums & Treatments",
        "Moisturizers & Creams",
        "Sunscreen & Sun Protection",
        "Toners & Mists",
        "Lip Treatments",
        "Eye Care & Serums"
    ],
    "K-Beauty": [
        "Korean Serums & Essences",
        "Snail Mucin Care",
        "Heartleaf Soothing Toners",
        "Korean Sunscreen SPF50+",
        "K-Beauty Cleansing Oils",
        "Sheet Masks & Packs"
    ],
    "Makeup & Nails": [
        "Foundations & BB Creams",
        "Concealers & Primers",
        "Lipsticks & Lip Tints",
        "Mascaras & Eyeliners",
        "Blushes & Highlighters",
        "Nail Care & Polish"
    ],
    "Hair Care": [
        "Shampoos",
        "Conditioners",
        "Hair Serums & Oils",
        "Hair Masks & Treatments"
    ],
    "Fragrance": [
        "Perfumes & Eau De Parfum",
        "Body Mists",
        "Deodorants & Body Sprays"
    ],
    "Personal Care": [
        "Body Lotions",
        "Shower Gels & Washes",
        "Hand & Foot Care"
    ],
    "Men's Care": [
        "Men's Face Wash",
        "Beard Care & Oils",
        "Men's Moisturizers"
    ]
}

def get_product_svg(category, name="", brand="TrendGroove", num_id=1):
    name_lower = name.lower()
    bg_grads = [
        ["#fff1f2", "#ffe4e6"],
        ["#f0fdf4", "#dcfce7"],
        ["#eff6ff", "#dbeafe"],
        ["#fdf4ff", "#fae8ff"],
        ["#fff7ed", "#ffedd5"],
        ["#f8fafc", "#e2e8f0"]
    ]
    c1, c2 = bg_grads[num_id % len(bg_grads)]

    if category == "Men's Care" or "men" in name_lower or "beard" in name_lower:
        if "beard" in name_lower or "oil" in name_lower:
            bottle_svg = """
            <rect x="165" y="130" width="70" height="150" rx="12" fill="#1e293b"/>
            <rect x="180" y="100" width="40" height="30" rx="4" fill="#d97706"/>
            <path d="M190 60 L210 60 L205 100 L195 100 Z" fill="#92400e"/>
            <circle cx="200" cy="55" r="14" fill="#fbbf24"/>
            <rect x="175" y="160" width="50" height="75" rx="4" fill="#334155"/>
            <text x="200" y="185" font-family="sans-serif" font-size="10" font-weight="900" fill="#f59e0b" text-anchor="middle">""" + brand.upper() + """</text>
            <text x="200" y="205" font-family="sans-serif" font-size="8" font-weight="700" fill="#cbd5e1" text-anchor="middle">BEARD OIL</text>
            """
        elif "moisturizer" in name_lower or "cream" in name_lower:
            bottle_svg = """
            <rect x="140" y="170" width="120" height="100" rx="20" fill="#0f172a"/>
            <rect x="130" y="140" width="140" height="35" rx="8" fill="#334155"/>
            <text x="200" y="210" font-family="sans-serif" font-size="11" font-weight="900" fill="#38bdf8" text-anchor="middle">""" + brand.upper() + """</text>
            <text x="200" y="230" font-family="sans-serif" font-size="8" font-weight="700" fill="#cbd5e1" text-anchor="middle">MEN'S CREAM</text>
            """
        else:
            bottle_svg = """
            <path d="M150 110 L250 110 L230 270 L170 270 Z" fill="#18181b"/>
            <rect x="170" y="270" width="60" height="20" rx="4" fill="#3f3f46"/>
            <text x="200" y="170" font-family="sans-serif" font-size="11" font-weight="900" fill="#f43f5e" text-anchor="middle">""" + brand.upper() + """</text>
            <text x="200" y="190" font-family="sans-serif" font-size="9" font-weight="800" fill="#a1a1aa" text-anchor="middle">CHARCOAL WASH</text>
            """
    elif category == "K-Beauty":
        bottle_svg = """
        <rect x="160" y="120" width="80" height="160" rx="16" fill="#fef3c7"/>
        <rect x="180" y="80" width="40" height="40" fill="#d97706"/>
        <text x="200" y="180" font-family="sans-serif" font-size="11" font-weight="900" fill="#78350f" text-anchor="middle">""" + brand.upper() + """</text>
        <text x="200" y="200" font-family="sans-serif" font-size="8" font-weight="800" fill="#92400e" text-anchor="middle">K-BEAUTY CARE</text>
        """
    elif category == "Makeup & Nails":
        bottle_svg = """
        <rect x="160" y="130" width="80" height="150" rx="12" fill="#fed7aa"/>
        <rect x="180" y="85" width="40" height="45" fill="#475569"/>
        <text x="200" y="180" font-family="sans-serif" font-size="10" font-weight="900" fill="#7c2d12" text-anchor="middle">""" + brand.upper() + """</text>
        <text x="200" y="200" font-family="sans-serif" font-size="8" font-weight="700" fill="#9a3412" text-anchor="middle">MAKEUP BEAUTY</text>
        """
    elif category == "Hair Care":
        bottle_svg = """
        <path d="M150 120 C150 90, 250 90, 250 120 L240 270 L160 270 Z" fill="#3b82f6"/>
        <rect x="180" y="65" width="40" height="30" rx="6" fill="#1d4ed8"/>
        <text x="200" y="170" font-family="sans-serif" font-size="11" font-weight="900" fill="white" text-anchor="middle">""" + brand.upper() + """</text>
        <text x="200" y="190" font-family="sans-serif" font-size="8" font-weight="800" fill="#93c5fd" text-anchor="middle">HAIR CARE</text>
        """
    elif category == "Fragrance":
        bottle_svg = """
        <path d="M140 130 L260 130 L240 260 L160 260 Z" fill="#fef3c7"/>
        <rect x="175" y="90" width="50" height="40" fill="#f59e0b"/>
        <text x="200" y="180" font-family="sans-serif" font-size="11" font-weight="900" fill="#78350f" text-anchor="middle">""" + brand.upper() + """</text>
        <text x="200" y="200" font-family="sans-serif" font-size="8" font-weight="800" fill="#92400e" text-anchor="middle">PERFUME MIST</text>
        """
    else:
        bottle_svg = """
        <rect x="155" y="120" width="90" height="160" rx="20" fill="white"/>
        <rect x="185" y="80" width="30" height="40" fill="#94a3b8"/>
        <text x="200" y="180" font-family="sans-serif" font-size="11" font-weight="900" fill="#1e293b" text-anchor="middle">""" + brand.upper() + """</text>
        <text x="200" y="200" font-family="sans-serif" font-size="8" font-weight="700" fill="#475569" text-anchor="middle">SKINCARE</text>
        """

    svg = """<svg xmlns="http://www.w3.org/2000/svg" width="400" height="400" viewBox="0 0 400 400">
      <defs>
        <linearGradient id="bg_""" + str(num_id) + """" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stop-color="""" + c1 + """"/>
          <stop offset="100%" stop-color="""" + c2 + """"/>
        </linearGradient>
      </defs>
      <rect width="400" height="400" fill="url(#bg_""" + str(num_id) + """)"/>
      <circle cx="200" cy="200" r="140" fill="white" opacity="0.6"/>
      """ + bottle_svg + """
      <rect x="15" y="15" width="85" height="22" rx="11" fill="#d61c59"/>
      <text x="57" y="30" font-family="sans-serif" font-size="9" font-weight="900" fill="white" text-anchor="middle">100% ORIGINAL</text>
    </svg>"""

    import urllib.parse
    return "data:image/svg+xml;utf8," + urllib.parse.quote(svg)

SPECIFIC_PRODUCTS = [
    # CeraVe
    ("CeraVe Hydrating Facial Cleanser 236ml", "CeraVe", "Skincare", "Face Wash & Cleansers", 3250, "Enriched with 3 essential ceramides and hyaluronic acid to restore skin barrier."),
    ("CeraVe Foaming Facial Cleanser 473ml", "CeraVe", "Skincare", "Face Wash & Cleansers", 4850, "Deep cleansing foaming gel formula for normal to oily skin."),
    ("CeraVe SA Smoothing Cleanser with Salicylic Acid", "CeraVe", "Skincare", "Face Wash & Cleansers", 3990, "Gently exfoliates dry, rough & bumpy skin while respecting skin barrier."),
    ("CeraVe Moisturizing Cream for Dry Skin 340g", "CeraVe", "Skincare", "Moisturizers & Creams", 4200, "Rich, non-greasy moisturizing cream with 24-hour hydration technology."),
    ("CeraVe AM Facial Moisturizing Lotion SPF 30", "CeraVe", "Skincare", "Sunscreen & Sun Protection", 4490, "Broad spectrum SPF 30 moisturizer with niacinamide and ceramides."),
    ("CeraVe PM Facial Moisturizing Lotion 89ml", "CeraVe", "Skincare", "Moisturizers & Creams", 4190, "Ultra-lightweight night moisturizer that helps repair skin overnight."),
    ("CeraVe Resurfacing Retinol Serum 30ml", "CeraVe", "Skincare", "Serums & Treatments", 5800, "Reduces post-acne marks and minimizes pores with encapsulated retinol."),
    ("CeraVe Eye Repair Cream for Dark Circles 14ml", "CeraVe", "Skincare", "Eye Care & Serums", 3650, "Visibly reduces dark circles and puffiness around sensitive eye area."),

    # The Ordinary
    ("The Ordinary Niacinamide 10% + Zinc 1% 30ml", "The Ordinary", "Skincare", "Serums & Treatments", 1950, "High-strength vitamin and mineral blemish formula for oil control."),
    ("The Ordinary Hyaluronic Acid 2% + B5 30ml", "The Ordinary", "Skincare", "Serums & Treatments", 2250, "Multi-depth hydration support with 5 forms of hyaluronic acid."),
    ("The Ordinary AHA 30% + BHA 2% Peeling Solution 30ml", "The Ordinary", "Skincare", "Serums & Treatments", 2450, "10-minute exfoliating facial solution for enhanced radiance and clarity."),
    ("The Ordinary Glycolic Acid 7% Toning Solution 240ml", "The Ordinary", "Skincare", "Toners & Mists", 3450, "Alpha hydroxy acid toner offering mild exfoliation for improved skin texture."),
    ("The Ordinary Caffeine Solution 5% + EGCG 30ml", "The Ordinary", "Skincare", "Eye Care & Serums", 2150, "Reduces look of eye contour pigmentation and puffiness."),
    ("The Ordinary Salicylic Acid 2% Solution 30ml", "The Ordinary", "Skincare", "Serums & Treatments", 2350, "Targeted blemish treatment serum formulated for acne-prone skin."),
    ("The Ordinary Retinol 0.5% in Squalane 30ml", "The Ordinary", "Skincare", "Serums & Treatments", 2650, "Water-free solution containing 0.5% pure retinol for fine line care."),
    ("The Ordinary Natural Moisturizing Factors + HA 100ml", "The Ordinary", "Skincare", "Moisturizers & Creams", 2950, "Surface hydration formula with amino acids and dermal lipids."),

    # Cosrx & K-Beauty
    ("Cosrx Advanced Snail 96 Mucin Power Essence 100ml", "Cosrx", "K-Beauty", "Snail Mucin Care", 4250, "Lightweight essence absorbs quickly to give skin a natural glow."),
    ("Cosrx Advanced Snail 92 All In One Cream 100g", "Cosrx", "K-Beauty", "Snail Mucin Care", 4650, "Nourishing tube cream that soothens sensitized skin post breakout."),
    ("Cosrx Low pH Good Morning Gel Cleanser 150ml", "Cosrx", "K-Beauty", "K-Beauty Cleansing Oils", 2950, "Gentle gel cleanser maintaining optimal skin pH balance."),
    ("Cosrx BHA Blackhead Power Liquid 100ml", "Cosrx", "K-Beauty", "Heartleaf Soothing Toners", 4450, "Exfoliating liquid toner targeting stubborn blackheads and clogged pores."),
    ("Cosrx Aloe Soothing Sun Cream SPF50+ PA+++", "Cosrx", "K-Beauty", "Korean Sunscreen SPF50+", 3850, "Moisturizing sun cream formulated with aloe leaf extract."),

    # Anua & K-Beauty
    ("Anua Heartleaf 77% Soothing Toner 250ml", "Anua", "K-Beauty", "Heartleaf Soothing Toners", 4950, "Korea's viral #1 soothing toner infused with 77% heartleaf extract."),
    ("Anua Heartleaf Pore Control Cleansing Oil 200ml", "Anua", "K-Beauty", "K-Beauty Cleansing Oils", 4850, "Deep cleansing oil effective for removing waterproof makeup & sebum."),
    ("Anua Niacinamide 10% + TXA 4% Dark Spot Serum 30ml", "Anua", "K-Beauty", "Korean Serums & Essences", 5450, "Targeted spot treatment correcting hyperpigmentation and acne scars."),
    ("Anua Heartleaf 70% Intense Calming Cream 50ml", "Anua", "K-Beauty", "Sheet Masks & Packs", 4750, "Intense calming moisture cream strengthening sensitive skin barriers."),

    # Beauty of Joseon
    ("Beauty of Joseon Relief Sun Rice + Probiotics SPF50+", "Beauty of Joseon", "K-Beauty", "Korean Sunscreen SPF50+", 3950, "Organic lightweight cream sunscreen with 30% rice extract."),
    ("Beauty of Joseon Dynasty Cream 50ml", "Beauty of Joseon", "K-Beauty", "Sheet Masks & Packs", 4450, "Luxurious Hanbang moisture cream enriched with ginseng and orchid."),
    ("Beauty of Joseon Revive Eye Serum Ginseng + Retinal", "Beauty of Joseon", "K-Beauty", "Korean Serums & Essences", 4250, "Smoothing retinal eye cream targeting fine lines around eyes."),
    ("Beauty of Joseon Glow Serum Propolis + Niacinamide 30ml", "Beauty of Joseon", "K-Beauty", "Korean Serums & Essences", 3850, "Honey-like serum created for acne-prone skin to refine pores."),

    # L'Oreal Paris
    ("L'Oreal Paris Revitalift 1.5% Hyaluronic Acid Serum 30ml", "L'Oreal Paris", "Skincare", "Serums & Treatments", 4490, "Dermatologist-validated serum providing 47% visible wrinkle reduction."),
    ("L'Oreal Paris Infallible 24H Fresh Wear Foundation", "L'Oreal Paris", "Makeup & Nails", "Foundations & BB Creams", 3850, "Lightweight full-coverage foundation resistant to sweat and transfer."),
    ("L'Oreal Paris Lash Paradise Waterproof Mascara Black", "L'Oreal Paris", "Makeup & Nails", "Mascaras & Eyeliners", 2750, "Volumizing mascara giving intense lash length and feather-soft volume."),
    ("L'Oreal Elseve Hyaluron Moisture Shampoo 400ml", "L'Oreal Paris", "Hair Care", "Shampoos", 1850, "72-hour moisture plump shampoo formulated with hyaluronic acid."),
    ("L'Oreal Extraordinary Oil Hair Serum 100ml", "L'Oreal Paris", "Hair Care", "Hair Serums & Oils", 2950, "Luxurious hair oil transforming dry hair into silky smooth shine."),

    # Maybelline New York
    ("Maybelline Fit Me Matte + Poreless Liquid Foundation", "Maybelline New York", "Makeup & Nails", "Foundations & BB Creams", 2450, "Oil-free pore-minimizing liquid foundation available in 40 shades."),
    ("Maybelline SuperStay Matte Ink Liquid Lipstick", "Maybelline New York", "Makeup & Nails", "Lipsticks & Lip Tints", 2250, "16-hour long-lasting matte liquid lipstick with precision arrow applicator."),
    ("Maybelline Instant Age Rewind Concealer Eraser", "Maybelline New York", "Makeup & Nails", "Concealers & Primers", 2350, "Multi-use concealer sponge tip erasing dark circles and red spots."),
    ("Maybelline Lash Sensational Sky High Mascara", "Maybelline New York", "Makeup & Nails", "Mascaras & Eyeliners", 2850, "Limitless length mascara infused with bamboo extract and fibers."),
    ("Maybelline Hyper Easy Liquid Eyeliner Pen Matte", "Maybelline New York", "Makeup & Nails", "Mascaras & Eyeliners", 1950, "Flex tip liquid liner pen delivering smooth skip-free lines."),

    # Nivea & Men's Care
    ("Nivea Soft Refreshingly Soft Moisturizing Cream 200ml", "Nivea", "Personal Care", "Body Lotions", 1250, "All-purpose moisturizing cream with Jojoba oil & Vitamin E."),
    ("Nivea Body Milk Intense Moisture Dry Skin 400ml", "Nivea", "Personal Care", "Body Lotions", 1850, "48-hour deep moisture body lotion for smooth soft skin."),
    ("Nivea Sun Protect & Moisture Lotion SPF 50 200ml", "Nivea", "Skincare", "Sunscreen & Sun Protection", 3250, "Water resistant sun protection lotion preventing UV sunburn."),
    ("Nivea Men Deep Impact Charcoal Face Wash 100g", "Nivea", "Men's Care", "Men's Face Wash", 990, "Charcoal black carbon face wash clearing oil and impurities."),
    ("CeraVe Men's Hydrating Face & Body Lotion 250ml", "CeraVe", "Men's Care", "Men's Moisturizers", 2950, "All-day men's hydration with essential ceramides & niacinamide."),
    ("L'Oreal Men Expert Barber Club Beard Oil 30ml", "L'Oreal Paris", "Men's Care", "Beard Care & Oils", 2450, "Rich cedarwood beard oil softening facial hair and conditioning skin."),

    # Garnier & Laneige
    ("Garnier Micellar Cleansing Water All-in-1 400ml", "Garnier", "Skincare", "Face Wash & Cleansers", 1650, "Gentle makeup remover cleansing face, eyes, and lips in one swipe."),
    ("Garnier Bright Complete Vitamin C Booster Serum 30ml", "Garnier", "Skincare", "Serums & Treatments", 2250, "Fades dark spots in 3 days with 30x Vitamin C concentrate."),
    ("Laneige Lip Sleeping Mask Berry 20g", "Laneige", "Skincare", "Lip Treatments", 3950, "Overnight lip mask sloughing away dead skin cells for plump lips."),
    ("Laneige Water Sleeping Mask Lavender 70ml", "Laneige", "K-Beauty", "Sheet Masks & Packs", 5450, "Overnight gel mask that replenishes moisture while you sleep."),
    ("Laneige Water Bank Blue Hyaluronic Cream 50ml", "Laneige", "Skincare", "Moisturizers & Creams", 6900, "Deep-sea hyaluronic acid moisturizer delivering lasting glass skin effect."),

    # Expanded fragrance assortment
    ("Afnan 9am Eau De Parfum 100ml", "Afnan", "Fragrance", "Perfumes & Eau De Parfum", 5600, "Fresh citrus woody fragrance with a long-lasting signature trail."),
    ("Afnan Silah Noir Eau De Parfum 100ml", "Afnan", "Fragrance", "Perfumes & Eau De Parfum", 6200, "Sweet oriental profile with amber, saffron, and sensual warmth."),
    ("Rasasi Hawas Eau De Parfum 100ml", "Rasasi", "Fragrance", "Perfumes & Eau De Parfum", 6900, "Fresh masculine scent built with aquatic notes and vibrant citrus."),
    ("Rasasi Qasr Al Hawas Eau De Parfum 100ml", "Rasasi", "Fragrance", "Perfumes & Eau De Parfum", 7900, "Luxurious woody-musky fragrance with rich depth and elegance."),
    ("Armaf Club de Nuit Sillage 105ml", "Armaf", "Fragrance", "Perfumes & Eau De Parfum", 8600, "Bold and long-lasting with smoky woods and crisp apple freshness."),
    ("Armaf Club de Nuit Untold 105ml", "Armaf", "Fragrance", "Perfumes & Eau De Parfum", 9100, "A lush caramel-amber fragrance with a smooth, seductive finish."),
    ("Dior Sauvage Elixir 100ml", "Dior", "Fragrance", "Perfumes & Eau De Parfum", 14200, "Intense fresh spicy scent crafted for a powerful everyday signature."),
    ("Bvlgari Man Wood Essence 100ml", "Bvlgari", "Fragrance", "Perfumes & Eau De Parfum", 13800, "Deep woody scent with warm spices and a refined musky dry down."),
    ("The Body Shop White Musk Body Mist 200ml", "The Body Shop", "Fragrance", "Body Mists", 2800, "Clean musky body mist with a soft, airy finish for daily wear."),
    ("Victoria's Secret Love Spell Mist 250ml", "Victoria's Secret", "Fragrance", "Body Mists", 3500, "Floral fruity mist with a sparkling, feminine glow."),
    ("Nivea Women Fresh Deodorant 150ml", "Nivea", "Fragrance", "Deodorants & Body Sprays", 2400, "All-day freshness with a light floral finish and long-lasting comfort."),
    ("Nivea Men Cool Kick Deodorant 150ml", "Nivea", "Fragrance", "Deodorants & Body Sprays", 2550, "Cooling deodorant infused with freshness for active daily wear."),

    # Expanded men's care assortment
    ("Nivea Men Sensitive Shaving Foam 200ml", "Nivea", "Men's Care", "Men's Face Wash", 2000, "Ultra-gentle shaving foam designed to protect skin and reduce irritation."),
    ("Nivea Men Charcoal Face Wash 100g", "Nivea", "Men's Care", "Men's Face Wash", 2200, "Deep cleansing charcoal wash removing oil, impurities, and excess sebum."),
    ("Nivea Men Energy Face Wash 100g", "Nivea", "Men's Care", "Men's Face Wash", 2100, "Invigorating clean wash with cooling freshness for busy mornings."),
    ("CeraVe Men's Hydrating Facial Cleanser 236ml", "CeraVe", "Men's Care", "Men's Face Wash", 3200, "Gentle hydrating cleanser for all skin types with ceramides and niacinamide."),
    ("L'Oreal Men Expert Beard Care Serum 30ml", "L'Oreal Paris", "Men's Care", "Beard Care & Oils", 2900, "Lightweight beard serum conditioning beard hair and softening skin underneath."),
    ("L'Oreal Men Expert Hydra Energetic Face Gel 100ml", "L'Oreal Paris", "Men's Care", "Men's Moisturizers", 3100, "Refreshing hydrating gel that nourishes skin without heavy residue."),
    ("CeraVe Men PM Facial Moisturizing Lotion 89ml", "CeraVe", "Men's Care", "Men's Moisturizers", 3800, "Night cream for men designed to restore hydration while you sleep."),
    ("The Ordinary Squalane Cleanser 50ml", "The Ordinary", "Men's Care", "Men's Face Wash", 3400, "Low irritation cleanser ideal before beard care or active routines."),
    ("The Ordinary Multi-Use Clay Mask 100ml", "The Ordinary", "Men's Care", "Men's Moisturizers", 3600, "Purifying clay formula to clarify skin and reduce visible buildup."),
    ("Beard & Blade Beard Oil Cedarwood 30ml", "Beard & Blade", "Men's Care", "Beard Care & Oils", 2600, "Cedar wood beard oil softening coarse hair while soothing the skin."),
    ("Beard & Blade Beard Balm 50g", "Beard & Blade", "Men's Care", "Beard Care & Oils", 2800, "Conditioning beard balm giving shape, shine, and all-day control."),
    ("The Man Company Grooming Kit Face Wash 150ml", "The Man Company", "Men's Care", "Men's Face Wash", 2500, "Cleansing facial wash for oily skin with a fresh masculine finish.")
]

def generate_200_products():
    random.seed(101)
    products = []
    pid = 1

    # First add all curated specific items
    for name, brand, cat, subcat, price, desc in SPECIFIC_PRODUCTS:
        orig_price = int(price * 1.25)
        img = get_product_svg(cat, name, brand, pid)
        products.append({
            "id": pid,
            "name": name,
            "brand": brand,
            "category": cat,
            "subcategory": subcat,
            "price": price,
            "original_price": orig_price,
            "discount_percentage": 20,
            "rating": round(random.uniform(4.5, 5.0), 1),
            "review_count": random.randint(45, 890),
            "is_bestseller": random.choice([True, False]),
            "is_hot_deal": True,
            "is_new": random.choice([True, False]),
            "in_stock": True,
            "sku": f"TG-{cat[:3].upper()}-{pid:03d}",
            "image": img,
            "description": desc
        })
        pid += 1

    # Fill remaining to 200 with unique variation combinations
    modifiers = [
        "Ultra Hydrating", "Advanced Repair", "Radiance Glow", "Purifying Deep", 
        "Gentle Soothing", "Restorative Night", "Clinical Strength", "Daily Shield", 
        "Silk Smooth", "Intense Moisture", "Organic Herbal", "Pro-Collagen"
    ]
    forms = ["Serum 50ml", "Moisturizer 100ml", "Cleanser 200ml", "Toner 150ml", "Lotion 300ml", "Mist 250ml", "Mask 75g", "Essence 100ml", "Lip Tint 5g", "Shampoo 400ml", "Oil 50ml"]

    while len(products) < 200:
        for cat, subcats in CATEGORIES.items():
            for subcat in subcats:
                if len(products) >= 200:
                    break
                brand = random.choice(BRANDS)
                mod = random.choice(modifiers)
                form = random.choice(forms)
                name = f"{brand} {mod} {subcat.split('&')[0].strip()} {form}"
                
                # Check for uniqueness
                if any(p["name"] == name for p in products):
                    continue

                price = random.choice([990, 1450, 1890, 2450, 2990, 3490, 4250, 4990, 5800, 6900])
                disc = random.choice([0, 10, 15, 20, 25, 30])
                orig_price = int(price * (1 + disc/100)) if disc > 0 else price
                img = get_product_svg(cat, name, brand, pid)

                products.append({
                    "id": pid,
                    "name": name,
                    "brand": brand,
                    "category": cat,
                    "subcategory": subcat,
                    "price": price,
                    "original_price": orig_price,
                    "discount_percentage": disc,
                    "rating": round(random.uniform(4.3, 4.9), 1),
                    "review_count": random.randint(18, 520),
                    "is_bestseller": disc >= 15,
                    "is_hot_deal": disc >= 20,
                    "is_new": pid % 4 == 0,
                    "in_stock": True,
                    "sku": f"TG-{cat[:3].upper()}-{pid:03d}",
                    "image": img,
                    "description": f"Formulated with high purity active ingredients by {brand}. Designed for optimal performance in Pakistani climate and skin types."
                })
                pid += 1

    return products

def init_sqlite_and_json():
    products = generate_200_products()
    
    with open("products.json", "w", encoding="utf-8") as f:
        json.dump(products, f, indent=2)
    print(f"Saved {len(products)} products to products.json")

    conn = sqlite3.connect("trendgroove.db")
    cursor = conn.cursor()
    cursor.execute("DROP TABLE IF EXISTS products")
    cursor.execute("""
        CREATE TABLE products (
            id INTEGER PRIMARY KEY,
            name TEXT,
            brand TEXT,
            category TEXT,
            subcategory TEXT,
            price INTEGER,
            original_price INTEGER,
            discount_percentage INTEGER,
            rating REAL,
            review_count INTEGER,
            is_bestseller BOOLEAN,
            is_hot_deal BOOLEAN,
            is_new BOOLEAN,
            in_stock BOOLEAN,
            sku TEXT,
            image TEXT,
            description TEXT
        )
    """)

    for p in products:
        cursor.execute("""
            INSERT INTO products VALUES (
                :id, :name, :brand, :category, :subcategory, :price, :original_price,
                :discount_percentage, :rating, :review_count, :is_bestseller,
                :is_hot_deal, :is_new, :in_stock, :sku, :image, :description
            )
        """, p)

    conn.commit()
    conn.close()
    print("Database trendgroove.db updated with 200 distinct products!")

if __name__ == "__main__":
    init_sqlite_and_json()
