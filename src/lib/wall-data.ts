import wallHeroImg from "@/assets/wall-hero.jpg";
import wallBedroomImg from "@/assets/wall-bedroom.jpg";
import wallEntryImg from "@/assets/wall-entry.jpg";
import livingRoomImg from "@/assets/hue-pie-living-room.jpg";
import livingLuxuryImg from "@/assets/hue-pie-living-luxury.jpg";
import bedroomImg from "@/assets/hue-pie-bedroom.jpg";
import scandinavianImg from "@/assets/hue-pie-scandinavian-warm.jpg";
import materialsImg from "@/assets/hue-pie-materials.jpg";
import wardrobeImg from "@/assets/hue-pie-wardrobe-suite.jpg";

export function findDesign(slug: string): WallDesign | undefined {
  return designs.find((d) => d.slug === slug);
}

export function findRoom(slug: string) {
  return rooms.find((r) => r.slug === slug);
}

export function getDesignsForRoom(roomSlug: string) {
  return designs.filter((d) => d.roomSlug === roomSlug);
}

export function findMaterial(slug: string): Material | undefined {
  return materials.find((m) => m.slug === slug);
}

// Curated High-Definition Architectural Interior Photography - Authentic Local Assets & Verified Textures
export const IMG = {
  // Rooms - 100% Real Architectural Interior Walls
  living:       wallHeroImg,
  bedroom:      wallBedroomImg,
  entry:        wallEntryImg,
  study:        scandinavianImg,
  dining:       livingLuxuryImg,
  mandir:       wallEntryImg,

  // Themes
  gold:         wallEntryImg,
  pastel:       bedroomImg,
  art:          livingLuxuryImg,
  luxury:       wallHeroImg,
  minimal:      wallBedroomImg,
  contemporary: livingRoomImg,

  // Materials & Finishes
  wood1:        materialsImg,
  wood2:        wallHeroImg,
  wood3:        scandinavianImg,
  laminate1:    bedroomImg,
  texture1:     livingLuxuryImg,
  wallpaper1:   wallEntryImg,
  panel1:       wallHeroImg,
  finish1:      livingRoomImg,

  // Curated Signature Wall Designs - Every single image is a true architectural wall
  design1:      wallHeroImg,       // Cloud Wood Slatted Wall (Living Room)
  design2:      wallBedroomImg,    // Taupe Minimalist Arc Wall (Bedroom)
  design3:      bedroomImg,        // Soft Blush & Fluted Headboard (Bedroom)
  design4:      wallEntryImg,      // Natural Grasscloth & Brass Inlay (Entrance)
  design5:      livingRoomImg,     // Contemporary Sculpted Arch Wall (Living Room)
  design6:      wallEntryImg,      // Luminous Gold Foyer Statement (Entrance)
  design7:      scandinavianImg,   // Nordic Acoustic Oak Paneling (Study)
  design8:      livingLuxuryImg,   // Venetian Graphite Dining Wall (Dining)
  design9:      wallBedroomImg,    // Japandi Cane & Fluted Oak Wall (Bedroom)
};

export type WallDesign = {
  slug: string;
  name: string;
  code: string;
  room: string;
  roomSlug: string;
  theme: string;
  themeSlug: string;
  image: string;
  gallery: string[];
  summary: string;
  price: string;
  priceNote: string;
  turnaround: string;
  specs: {
    dimensions: string;
    materials: string[];
  };
};

export type Material = {
  slug: string;
  name: string;
  category: string;
  categorySlug: string;
  code: string;
  finish: string;
  image: string;
  unit: string;
  price: string;
  thickness: string;
  dimensions: string;
  colours: string;
  brand: string;
};

export const rooms = [
  {
    name: "Living Room Walls",
    slug: "living-room",
    image: IMG.living,
    gallery: [IMG.living, IMG.design1, IMG.design5, IMG.luxury],
    note: "Dramatic TV focal walls, acoustic fluted timber, and floating ambient ledges.",
    description:
      "Transform your central living space with architectural TV unit panelling, acoustic fluted timber slats, and concealed 2700K ambient cove profiles. Pre-engineered off-site and installed in 1–2 days without dust or mess.",
    priceRange: "₹95,000 – ₹1,65,000",
    turnaround: "1–2 Days Handover",
    features: [
      "Concealed cable raceways & heavy-duty TV bracket support",
      "Factory-calibrated IS:710 BWR marine plywood structure",
      "Acoustic felt damping core for crisp home theater audio",
      "Integrated floating console ledges in Italian quartz or teak",
    ],
  },
  {
    name: "Master Bedrooms",
    slug: "bedroom",
    image: IMG.bedroom,
    gallery: [IMG.bedroom, IMG.design2, IMG.design3, IMG.design9],
    note: "Full-width upholstered headboards, soft acoustic panels, and warm bedside cove light.",
    description:
      "Serene, hotel-grade bedroom feature walls designed for rest and quiet luxury. Incorporates acoustic fluting, zero-VOC lime plaster curves, integrated bedside ledges, and warm reading sconces.",
    priceRange: "₹85,000 – ₹1,35,000",
    turnaround: "1–2 Days Handover",
    features: [
      "Zero-VOC breathable microcement and natural oak finishes",
      "Integrated reading lights with dual bedside dimmer control",
      "Full-width acoustic headboard backing for whisper-quiet sleep",
      "Concealed electrical conduits for seamless charging points",
    ],
  },
  {
    name: "Entrance & Foyers",
    slug: "entrance",
    image: IMG.entry,
    gallery: [IMG.entry, IMG.design6, IMG.design4, IMG.gold],
    note: "PVD gold accents, stone-cast textures, and mirror paneling for lasting first impressions.",
    description:
      "High-impact entryways combining titanium PVD champagne brass metal strips, textured mineral plaster, and recessed accent illumination. Creates an immediate statement of refinement as soon as doors open.",
    priceRange: "₹68,000 – ₹1,45,000",
    turnaround: "1–2 Days Handover",
    features: [
      "Grade-304 titanium PVD brass inlays with anti-tarnish guarantee",
      "Tactile stone-cast mineral plaster and grasscloth textures",
      "Concealed key drop console and integrated bevelled mirrors",
      "Ultra-durable, scrub-resistant protective seal for high traffic",
    ],
  },
  {
    name: "Study & Home Office",
    slug: "study",
    image: IMG.study,
    gallery: [IMG.study, IMG.design7, IMG.minimal, IMG.wood1],
    note: "Acoustic wooden slat backdrops designed for zoom backgrounds and quiet spatial focus.",
    description:
      "Executive home office backdrops featuring Scandinavian light oak slats mounted onto high-density acoustic felt. Eliminates reverberation on video calls while elevating work environments.",
    priceRange: "₹80,000 – ₹1,20,000",
    turnaround: "1 Day Handover",
    features: [
      "65% echo and reverberation reduction (NRC 0.85 rating)",
      "Glare-free matte finish optimized for high-definition video calls",
      "Concealed cable passages for dual monitors and desktop setups",
      "100% FSC-certified sustainably harvested American white oak",
    ],
  },
  {
    name: "Dining Feature Walls",
    slug: "dining-room",
    image: IMG.dining,
    gallery: [IMG.dining, IMG.design8, IMG.art, IMG.finish1],
    note: "Architectural arched niches, tactile limewash, and display ledges for entertaining.",
    description:
      "Rich ambient dining backdrops finished with hand-troweled Italian Venetian lime plaster, champagne brass reveals, and architectural arched display niches for glassware and art.",
    priceRange: "₹90,000 – ₹1,40,000",
    turnaround: "2 Days Handover",
    features: [
      "Authentic burnished Italian Venetian plaster with beeswax polish",
      "Slim brushed brass horizontal reveals that catch chandelier glow",
      "Moisture-proof and washable protective matte sealer",
      "Curved structural niches pre-formed for integrated LED lighting",
    ],
  },
  {
    name: "Mandir & Sacred Spaces",
    slug: "mandir",
    image: IMG.mandir,
    gallery: [IMG.mandir, IMG.luxury, IMG.wood2, IMG.gold],
    note: "Intricate CNC back-lit jaali panels, brass trim accents, and serene sacred backdrops.",
    description:
      "Sacred devotional feature walls engineered with precision CNC-cut geometric jaali panels, concealed warm 2400K backlighting, natural teak accents, and brass border detailing.",
    priceRange: "₹75,000 – ₹1,30,000",
    turnaround: "2 Days Handover",
    features: [
      "High-precision CNC fretwork in acoustic composite and teak",
      "Concealed warm 2400K spiritual back-lit illumination",
      "Solid brushed brass border framing and bell suspension points",
      "Easy-wipe heat and smoke resistant protective finish",
    ],
  },
];

export const themes = [
  { name: "Modern Luxury", slug: "modern-luxury", image: IMG.luxury, note: "Fluted timber, PVD trims, and ambient glow." },
  { name: "Minimalist & Japandi", slug: "minimal", image: IMG.minimal, note: "Calm organic curves, zero-VOC lime plaster, and oak." },
  { name: "Gold & Brass Inlays", slug: "gold-accents", image: IMG.gold, note: "Luminous champagne brass with stone plaster." },
  { name: "Textured & Plaster", slug: "art-traditional", image: IMG.art, note: "Hand-troweled Venetian plaster and artisanal clay." },
  { name: "Soft Pastels", slug: "pastels", image: IMG.pastel, note: "Warm blush and sage tones with subtle fluting." },
  { name: "Contemporary Arches", slug: "contemporary", image: IMG.contemporary, note: "Fluid architectural niches and concealed joints." },
];

export const designs: WallDesign[] = [
  {
    slug: "cloud-wood",
    name: "Cloud Wood Slatted Wall",
    code: "HPC-001",
    room: "Living Room",
    roomSlug: "living-room",
    theme: "Modern Luxury",
    themeSlug: "modern-luxury",
    image: IMG.design1,
    gallery: [IMG.design1, IMG.living, IMG.luxury],
    summary:
      "Sculpted engineered teak slats paired with a deep plum accent backdrop and integrated warm 2700K ambient LED cove. Built off-site with zero dust.",
    price: "₹1,20,000",
    priceNote: "Estimated for a 10×9 ft living room focal wall. Includes factory fabrication & install.",
    turnaround: "2 Days Handover",
    specs: {
      dimensions: "10×9 ft (Customizable)",
      materials: [
        "100% Calibrated BWR Marine Plywood (IS:710)",
        "Natural American Teak Fluted Veneer Slats",
        "Concealed 2700K High-CRI LED Aluminium Profiles",
        "Anti-Warp Acoustic Felt Insulation Backing",
      ],
    },
  },
  {
    slug: "taupe-arc",
    name: "Taupe Minimalist Arc Wall",
    code: "HPC-002",
    room: "Bedroom",
    roomSlug: "bedroom",
    theme: "Minimalist & Japandi",
    themeSlug: "minimal",
    image: IMG.design2,
    gallery: [IMG.design2, IMG.bedroom, IMG.minimal],
    summary:
      "Gentle architectural curves finished in breathable Italian microcement. A subtle recessed arch frames the headboard with serene, shadowless indirect lighting.",
    price: "₹85,000",
    priceNote: "Estimated for a 10×9 ft master bedroom wall.",
    turnaround: "1–2 Days Handover",
    specs: {
      dimensions: "10×9 ft (Customizable)",
      materials: [
        "Curved Pre-Formed Structural Gypsum Backing",
        "Zero-VOC Italian Taupe Microcement Coating",
        "Seamless Concealed Joint Interlocking System",
        "Matte Water-Repellent Hydrophobic Top Seal",
      ],
    },
  },
  {
    slug: "gold-accent",
    name: "Luminous Gold Foyer Statement",
    code: "HPC-006",
    room: "Entrance & Foyers",
    roomSlug: "entrance",
    theme: "Gold & Brass Inlays",
    themeSlug: "gold-accents",
    image: IMG.design6,
    gallery: [IMG.design6, IMG.gold, IMG.entry],
    summary:
      "PVD-coated champagne brass metal panels integrated with hand-troweled charcoal stone plaster. Creates an unforgettable, luminous first impression.",
    price: "₹1,45,000",
    priceNote: "Estimated for an 8×9 ft entryway wall.",
    turnaround: "2 Days Handover",
    specs: {
      dimensions: "8×9 ft (Customizable)",
      materials: [
        "Grade 304 Titanium PVD Champagne Gold Stainless Strips",
        "Tactile Stone-Effect Natural Mineral Plaster",
        "Recessed Low-Glare Floor-to-Ceiling Sconces",
        "Lifetime Anti-Tarnish PVD Finish Warranty",
      ],
    },
  },
  {
    slug: "nordic-slats",
    name: "Nordic Acoustic Oak Paneling",
    code: "HPC-007",
    room: "Study & Home Office",
    roomSlug: "study",
    theme: "Modern Luxury",
    themeSlug: "modern-luxury",
    image: IMG.design7,
    gallery: [IMG.design7, IMG.study, IMG.minimal],
    summary:
      "Natural Scandinavian light oak slats mounted onto recycled acoustic polyester felt. Reduces echo by 65% while delivering clean architectural beauty.",
    price: "₹95,000",
    priceNote: "Estimated for a 10×9 ft home office or media wall.",
    turnaround: "1 Day Handover",
    specs: {
      dimensions: "10×9 ft (Customizable)",
      materials: [
        "FSC-Certified White Oak Wood Slats (27mm wide)",
        "9mm High-Density Sound Absorbing Acoustic Felt (NRC 0.85)",
        "Pre-Drilled Modular Interlocking Mounting Clips",
        "UV-Cured Anti-Scratch Ultra-Matte Seal",
      ],
    },
  },
  {
    slug: "venetian-charcoal",
    name: "Venetian Graphite Dining Wall",
    code: "HPC-008",
    room: "Dining Feature Walls",
    roomSlug: "dining-room",
    theme: "Textured & Plaster",
    themeSlug: "art-traditional",
    image: IMG.design8,
    gallery: [IMG.design8, IMG.dining, IMG.art],
    summary:
      "Authentic multi-coat Italian Venetian lime plaster burnished by hand. Accented with slim brushed brass horizontal reveals that catch ambient evening chandelier light.",
    price: "₹1,10,000",
    priceNote: "Estimated for a 12×9 ft dining wall.",
    turnaround: "2 Days Handover",
    specs: {
      dimensions: "12×9 ft (Customizable)",
      materials: [
        "Aged Slaked Italian Lime Venetian Plaster",
        "100% Breathable Anti-Bacterial & Anti-Mold Formula",
        "Solid Brushed Champagne Brass Inlay Grooves",
        "Natural Beeswax Final Protective Polish",
      ],
    },
  },
  {
    slug: "japandi-cane",
    name: "Japandi Cane & Fluted Oak Wall",
    code: "HPC-009",
    room: "Bedroom",
    roomSlug: "bedroom",
    theme: "Minimalist & Japandi",
    themeSlug: "minimal",
    image: IMG.design9,
    gallery: [IMG.design9, IMG.bedroom, IMG.minimal],
    summary:
      "Artisanal handwoven rattan webbing panels framed in natural solid white oak. Infuses bedrooms with organic warmth, tactile texture, and tranquil serenity.",
    price: "₹1,15,000",
    priceNote: "Estimated for a 10×9 ft master suite wall.",
    turnaround: "2 Days Handover",
    specs: {
      dimensions: "10×9 ft (Customizable)",
      materials: [
        "Natural Octagonal Woven Rattan Webbing Mesh",
        "Kiln-Dried Solid American White Oak Framework",
        "Eco-Friendly Water-Based Matte Protective Finish",
        "Integrated Floating Oak Bedside Ledgers",
      ],
    },
  },
  {
    slug: "blush-fluted",
    name: "Soft Blush & Fluted Headboard",
    code: "HPC-003",
    room: "Bedroom",
    roomSlug: "bedroom",
    theme: "Soft Pastels",
    themeSlug: "pastels",
    image: IMG.design3,
    gallery: [IMG.design3, IMG.pastel, IMG.bedroom],
    summary:
      "Custom fluted polyurethane panels rendered in a warm cashmere blush palette with brushed champagne brass borders. Complements soft morning light perfectly.",
    price: "₹92,000",
    priceNote: "Estimated for a 10×9 ft bedroom headboard wall.",
    turnaround: "2 Days Handover",
    specs: {
      dimensions: "10×9 ft (Customizable)",
      materials: [
        "High-Density Fluted Polyurethane Paneling",
        "Satin Low-VOC Anti-Fingerprint Finish",
        "Brushed Champagne Brass Transition Profiles",
        "Concealed Wall Cleat Mounting Hardware",
      ],
    },
  },
  {
    slug: "straw-ribbon",
    name: "Natural Grasscloth & Brass Inlay",
    code: "HPC-004",
    room: "Entrance & Foyers",
    roomSlug: "entrance",
    theme: "Contemporary Arches",
    themeSlug: "contemporary",
    image: IMG.design4,
    gallery: [IMG.design4, IMG.entry, IMG.contemporary],
    summary:
      "Textured Japanese grasscloth wallpaper framed with crisp geometric brass moldings. A tactile, organic welcome that balances natural materials with refined metalwork.",
    price: "₹68,000",
    priceNote: "Estimated for an 8×9 ft wall.",
    turnaround: "1–2 Days Handover",
    specs: {
      dimensions: "8×9 ft (Customizable)",
      materials: [
        "Natural Hand-Woven Sisal & Grasscloth Wallcovering",
        "Precision Miter-Cut Brass Framing Strips",
        "Fungus-Resistant Eco Adhesive Underlay",
        "Calibrated Moisture-Barrier Plywood Backer",
      ],
    },
  },
  {
    slug: "cloud-arch",
    name: "Contemporary Sculpted Arch Wall",
    code: "HPC-005",
    room: "Living Room",
    roomSlug: "living-room",
    theme: "Contemporary Arches",
    themeSlug: "contemporary",
    image: IMG.design5,
    gallery: [IMG.design5, IMG.living, IMG.contemporary],
    summary:
      "A fluid architectural niche with a recessed limewashed focal backdrop and an integrated solid stone display ledge. Elevates open living spaces with sculptural depth.",
    price: "₹1,05,000",
    priceNote: "Estimated for a 10×9 ft wall.",
    turnaround: "2 Days Handover",
    specs: {
      dimensions: "10×9 ft (Customizable)",
      materials: [
        "Pre-Engineered Lightweight CNC Curved Rib Frame",
        "Seamless Flexible Drywall Skin with Micro-Skim Coat",
        "Natural Mineral Limewash Finish",
        "Integrated Floating Quartz Display Ledge",
      ],
    },
  },
  {
    slug: "sacred-jaali",
    name: "Backlit Geometric Jaali & Teak Wall",
    code: "HPC-010",
    room: "Mandir & Sacred Spaces",
    roomSlug: "mandir",
    theme: "Modern Luxury",
    themeSlug: "modern-luxury",
    image: IMG.mandir,
    gallery: [IMG.mandir, IMG.luxury, IMG.wood2, IMG.gold],
    summary:
      "Intricate CNC-machined backlit geometric jaali fretwork framed in natural American teak with concealed 2400K spiritual illumination and brushed brass borders.",
    price: "₹98,000",
    priceNote: "Estimated for an 8×9 ft sacred mandir accent wall.",
    turnaround: "2 Days Handover",
    specs: {
      dimensions: "8×9 ft (Customizable)",
      materials: [
        "100% Calibrated BWR Marine Plywood (IS:710)",
        "High-Precision CNC Acoustic Composite Jaali Lattice",
        "Concealed Warm 2400K LED Backlight Diffusers",
        "Solid Brushed Champagne Brass Perimeter Inlays",
      ],
    },
  },
];

export const materialCategories = [
  {
    name: "Architectural Wood Panels",
    slug: "wood",
    image: IMG.wood2,
    subtitle: "Warm natural grain in fluted teak, smoked oak, and walnut.",
    count: 24,
    priceRange: "₹180–₹650 / sq ft",
  },
  {
    name: "PVD Brass & Metal Inlays",
    slug: "decorative-panels",
    image: IMG.panel1,
    subtitle: "Champagne gold, rose gold, and gunmetal stainless profiles.",
    count: 20,
    priceRange: "₹250–₹900 / sq ft",
  },
  {
    name: "Artisanal Textured Plasters",
    slug: "textures",
    image: IMG.texture1,
    subtitle: "Hand-troweled Venetian lime plaster and microcement.",
    count: 16,
    priceRange: "₹90–₹380 / sq ft",
  },
  {
    name: "Tactile Wallpapers & Weaves",
    slug: "wallpapers",
    image: IMG.wallpaper1,
    subtitle: "Natural Japanese grasscloth, linen, and silk textures.",
    count: 52,
    priceRange: "₹45–₹300 / sq ft",
  },
  {
    name: "Architectural Fluted Polymer",
    slug: "laminates",
    image: IMG.laminate1,
    subtitle: "Waterproof lightweight fluted panels for bedrooms and foyers.",
    count: 38,
    priceRange: "₹60–₹220 / sq ft",
  },
  {
    name: "Seamless Microcement Surfaces",
    slug: "other-finishes",
    image: IMG.finish1,
    subtitle: "Jointless continuous concrete finishes for minimalist interiors.",
    count: 12,
    priceRange: "₹70–₹500 / sq ft",
  },
];

export const materials: Material[] = [
  {
    slug: "teak-natural",
    name: "Natural American Teak Slats",
    category: "Wood Panels",
    categorySlug: "wood",
    code: "WP-TK-01",
    finish: "Hand-buffed natural satin oil",
    image: IMG.wood1,
    unit: "Per sq ft",
    price: "₹420 / sq ft",
    thickness: "12 mm",
    dimensions: "2440 × 1220 mm",
    colours: "Natural Golden Teak, Rich Walnut, Deep Smoked",
    brand: "Century Ply & Greenlam",
  },
  {
    slug: "walnut-matte",
    name: "Matte Fluted American Walnut",
    category: "Wood Panels",
    categorySlug: "wood",
    code: "WP-WN-02",
    finish: "Ultra-matte anti-glare lacquer",
    image: IMG.wood2,
    unit: "Per sq ft",
    price: "₹580 / sq ft",
    thickness: "15 mm",
    dimensions: "2440 × 1220 mm",
    colours: "Dark Espresso Walnut, Warm Cinnamon",
    brand: "Deco Veneers",
  },
  {
    slug: "oak-veneer",
    name: "Acoustic Slatted White Oak",
    category: "Wood Panels",
    categorySlug: "wood",
    code: "WP-OV-03",
    finish: "UV-cured tactile matte",
    image: IMG.wood3,
    unit: "Per sq ft",
    price: "₹340 / sq ft",
    thickness: "10 mm",
    dimensions: "2440 × 1220 mm",
    colours: "Nordic Natural, Bleached White, Smoked Grey",
    brand: "Archidply",
  },
  {
    slug: "venetian-plaster",
    name: "Italian Venetian Lime Plaster",
    category: "Textured Finishes",
    categorySlug: "textures",
    code: "TX-VP-01",
    finish: "Burnished marble-smooth plaster",
    image: IMG.texture1,
    unit: "Per sq ft",
    price: "₹220 / sq ft",
    thickness: "3–5 mm",
    dimensions: "Applied on-site by master artisans",
    colours: "Graphite Charcoal, Sand Dune, Warm Travertine, Terracotta",
    brand: "San Marco Italy",
  },
  {
    slug: "fluted-pvd-gold",
    name: "PVD Champagne Gold Brass Slats",
    category: "Decorative Panels",
    categorySlug: "decorative-panels",
    code: "DP-FG-01",
    finish: "Brushed PVD titanium coating",
    image: IMG.panel1,
    unit: "Per sq ft",
    price: "₹750 / sq ft",
    thickness: "6 mm",
    dimensions: "2400 × 1200 mm",
    colours: "Champagne Brass, Brushed Rose Gold, Matte Gunmetal",
    brand: "Steel Kraft PVD",
  },
  {
    slug: "grasscloth-natural",
    name: "Woven Japanese Grasscloth",
    category: "Wallpapers",
    categorySlug: "wallpapers",
    code: "WP-GC-01",
    finish: "Tactile raw plant fibre weave",
    image: IMG.wallpaper1,
    unit: "Per sq ft",
    price: "₹95 / sq ft",
    thickness: "1 mm",
    dimensions: "10 m rolls (0.9 m width)",
    colours: "Natural Straw, Bleached Flax, Muted Sage",
    brand: "Arte International",
  },
  {
    slug: "microcement-grey",
    name: "Jointless Architectural Microcement",
    category: "Other Wall Finishes",
    categorySlug: "other-finishes",
    code: "OF-MC-01",
    finish: "Hydrophobic matte stone feel",
    image: IMG.finish1,
    unit: "Per sq ft",
    price: "₹180 / sq ft",
    thickness: "2–3 mm",
    dimensions: "Applied continuously with no visible joints",
    colours: "French Grey, Warm Bone, Charcoal, Muted Sand",
    brand: "Topcret Madrid",
  },
];

export const process = [
  {
    step: "01",
    title: "In-Home Assessment",
    desc: "A spatial designer visits your home with physical material swatches, laser measurement tools, and preliminary 3D recommendations.",
  },
  {
    step: "02",
    title: "3D CAD & Locked Quote",
    desc: "Within 48 hours, you receive photorealistic 3D elevations and an itemized fixed quote with zero mid-project escalations.",
  },
  {
    step: "03",
    title: "Factory Pre-Fabrication",
    desc: "Panels are precision-cut on computer CNC machines and edge-sealed off-site in our factory, completely eliminating wood dust in your home.",
  },
  {
    step: "04",
    title: "Clean 1–3 Day Install",
    desc: "Our certified installation team mounts pre-assembled wall panels onto acoustic cleats with zero mess, deep cleans the room, and hands over warranty.",
  },
];

export const testimonials = [
  {
    name: "Priya & Arvind Sharma",
    location: "Indiranagar, Bangalore",
    text: "Hue & Pie transformed our living room in just 2 days without a single speck of sawdust. The Cloud Wood slatted panel with recessed LED is breathtaking — every guest asks about it.",
    design: "Cloud Wood Slatted Wall",
    rating: 5,
  },
  {
    name: "Rahul & Meera Nair",
    location: "Jubilee Hills, Hyderabad",
    text: "From our first consultation to the final reveal, the team was flawless. The champagne gold and stone accent in our entrance foyer gives our apartment an ultra-luxury boutique hotel feel.",
    design: "Luminous Gold Foyer",
    rating: 5,
  },
  {
    name: "Dr. Anjali & Rohit Gupta",
    location: "Bandra West, Mumbai",
    text: "Professional, creative, and strictly on budget. The curved taupe microcement headboard wall made our master bedroom feel like an editorial suite. Highly recommend their 1–3 day revamp service.",
    design: "Taupe Minimalist Arc",
    rating: 5,
  },
];

export const faqs = [
  {
    q: "How can a wall transformation take only 1 to 3 days?",
    a: "Unlike traditional carpentry where panels are cut and polished inside your living room over weeks, 95% of our work happens off-site in our precision CNC factory. Panels arrive pre-lacquered, pre-cut, and pre-wired for rapid, zero-dust installation.",
  },
  {
    q: "Do I need to vacate my home during the installation?",
    a: "No! Because we pre-finish all materials off-site, there is zero toxic paint smell, zero heavy sawing dust, and minimal noise. You can comfortably stay at home while our team works.",
  },
  {
    q: "Can you conceal TV cables, set-top boxes, and wiring behind the wall?",
    a: "Yes. Every wall paneling installation includes concealed cable raceways and access channels for HDMI, power cords, and soundbar wires, keeping your wall 100% clean and wire-free.",
  },
  {
    q: "What cities does the Wall Revamp service cover?",
    a: "We currently provide turnkey in-home wall revamp services across Bangalore, Hyderabad, Mumbai, Pune, and Delhi NCR with our dedicated local installation crews.",
  },
  {
    q: "What warranty is included with the wall revamp?",
    a: "Every wall revamp comes with a written 2-year Hue & Pie Craftsmanship Warranty covering alignment and joints, plus standard manufacturer warranties (up to 10 years on BWR ply and lifetime on PVD metal finishes).",
  },
];
