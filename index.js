// ============================================================
// products.js — Product data source for the entire store
// ============================================================

const products = [
  {
    id: 1,
    name: "Arc Desk Lamp",
    price: 89.99,
    category: "Lighting",
    rating: 4.8,
    reviews: 214,
    badge: "Bestseller",
    description:
      "A sculptural arc lamp with a weighted marble base and adjustable matte-black arm. Warm 2700K LED included. Perfect for reading nooks or statement desks.",
    specs: ["Height: 165 cm", "Bulb: E27 LED 8W", "Cord: 2 m fabric", "Base: Genuine marble"],
    images: [
      "https://images.unsplash.com/photo-1507473885765-e6ed057f782c?w=800&q=80",
      "https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=800&q=80",
    ],
  },
  {
    id: 2,
    name: "Linen Throw Pillow",
    price: 34.99,
    category: "Textiles",
    rating: 4.6,
    reviews: 88,
    badge: "New",
    description:
      "Pre-washed Belgian linen pillow cover in natural oat. Invisible zipper closure. The relaxed texture adds warmth without bulk to any sofa or bed.",
    specs: ['Size: 50×50 cm', "Fill: Duck feather insert", "Care: Machine wash cold", "Material: 100% Belgian linen"],
    images: [
      "https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=800&q=80",
      "https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=800&q=80",
    ],
  },
  {
    id: 3,
    name: "Ceramic Pour-Over Set",
    price: 54.00,
    category: "Kitchen",
    rating: 4.9,
    reviews: 173,
    badge: "Staff Pick",
    description:
      "Hand-thrown stoneware dripper and carafe with a matte glaze finish. Holds 600 ml. Each piece is unique — slight variations in colour and form are part of the craft.",
    specs: ["Capacity: 600 ml", "Material: Stoneware", "Dishwasher safe: No", "Filter size: #2 cone"],
    images: [
      "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=800&q=80",
      "https://images.unsplash.com/photo-1509042239860-f550ce710b93?w=800&q=80",
    ],
  },
  {
    id: 4,
    name: "Walnut Side Table",
    price: 249.00,
    category: "Furniture",
    rating: 4.7,
    reviews: 59,
    badge: null,
    description:
      "Solid black-walnut side table with a hairpin steel leg. Oil-waxed finish that deepens over time. A piece that ages with your home.",
    specs: ['Dimensions: 40×40×55 cm', "Material: Solid walnut + steel", "Finish: Hardwax oil", "Max load: 20 kg"],
    images: [
      "https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=800&q=80",
      "https://images.unsplash.com/photo-1506439773649-6e0eb8cfb237?w=800&q=80",
    ],
  },
  {
    id: 5,
    name: "Merino Wool Blanket",
    price: 119.00,
    category: "Textiles",
    rating: 4.8,
    reviews: 132,
    badge: null,
    description:
      "Extra-fine 17.5-micron merino in a herringbone weave. Naturally temperature-regulating. Comes rolled and ribboned in a reusable cotton bag.",
    specs: ['Size: 130×200 cm', "Weight: 500 gsm", "Care: Dry clean or hand wash", "Origin: New Zealand merino"],
    images: [
      "https://images.unsplash.com/photo-1584100936595-c0654b55a2e2?w=800&q=80",
      "https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=800&q=80",
    ],
  },
  {
    id: 6,
    name: "Brass Wall Clock",
    price: 78.00,
    category: "Decor",
    rating: 4.5,
    reviews: 96,
    badge: "Limited",
    description:
      "Brushed brass case with open-face skeleton dial and silent quartz movement. Minimal indices — time-telling as an art form. Requires 1× AA battery.",
    specs: ['Diameter: 30 cm', "Movement: Silent quartz", "Battery: 1× AA (not included)", "Mounting: Single hook"],
    images: [
      "https://images.unsplash.com/photo-1563861826100-9cb868fdbe1c?w=800&q=80",
      "https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=800&q=80",
    ],
  },
  {
    id: 7,
    name: "Concrete Planter",
    price: 42.00,
    category: "Garden",
    rating: 4.4,
    reviews: 67,
    badge: null,
    description:
      "Lightweight GFRC (glass-fibre reinforced concrete) planter with a drainage hole and cork base. Suits indoor tropicals or outdoor succulents.",
    specs: ['Size: 15×15×18 cm', "Material: GFRC", "Drainage: Yes (hole + plug)", "Indoor/Outdoor: Both"],
    images: [
      "https://images.unsplash.com/photo-1416879595882-3373a0480b5b?w=800&q=80",
      "https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=800&q=80",
    ],
  },
  {
    id: 8,
    name: "Linen Desk Pad",
    price: 29.00,
    category: "Office",
    rating: 4.7,
    reviews: 201,
    badge: "Popular",
    description:
      "Water-resistant linen surface bonded to a 3 mm cork base. Protects your desk, absorbs sound, and looks beautiful doing both. Non-slip backing.",
    specs: ['Size: 60×35 cm', "Surface: Water-resistant linen", "Base: 3 mm cork", "Backing: Non-slip silicone"],
    images: [
      "https://images.unsplash.com/photo-1593642632559-0c6d3fc62b89?w=800&q=80",
      "https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=800&q=80",
    ],
  },
];