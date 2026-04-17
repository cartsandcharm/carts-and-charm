export interface Product {
  id: string;
  name: string;
  price: number; // stored in cents; display as price/100
  category: string;
  imageUrl: string;
  shortDescription: string;
  badge?: "New" | "Best Seller" | "Low Stock";
}

// Categories whose products show an XS–XL size selector
export const SIZED_CATEGORIES = new Set(["Tops", "Bottoms", "Dresses", "Scarves"]);

const products: Product[] = [
  // ── Tops ──────────────────────────────────────────────────────────────────
  {
    id: "p1",
    name: "The Peachtree Puff Sleeve Top",
    price: 3800,
    category: "Tops",
    imageUrl: "https://placehold.co/400x500/F4B8C1/white?text=Puff+Sleeve+Top",
    shortDescription:
      "The puff sleeve top your wardrobe has been missing. Light as a Georgia breeze and bold enough to turn heads at the club.",
  },
  {
    id: "p2",
    name: "Sweet Tea Flutter Blouse",
    price: 4400,
    category: "Tops",
    imageUrl: "https://placehold.co/400x500/F4B8C1/white?text=Flutter+Blouse",
    badge: "Best Seller",
    shortDescription:
      "As breezy and sweet as a glass of sweet tea on the porch. Our flutter blouse pairs with everything — wear it to the market or straight to the 19th hole.",
  },
  {
    id: "p3",
    name: "Cart Queen Crop Tee",
    price: 2800,
    category: "Tops",
    imageUrl: "https://placehold.co/400x500/F4B8C1/white?text=Cart+Queen+Tee",
    shortDescription:
      "Wear your title proudly, honey. This cropped tee in soft ribbed cotton is your off-duty uniform for every cart path adventure.",
  },
  {
    id: "p4",
    name: "Magnolia Off-Shoulder Top",
    price: 5200,
    category: "Tops",
    imageUrl: "https://placehold.co/400x500/F4B8C1/white?text=Off-Shoulder+Top",
    badge: "New",
    shortDescription:
      "A little flirty, a little fancy — just like you. This off-shoulder top in ivory cotton is made for warm evenings and long summer days.",
  },
  {
    id: "p5",
    name: "Dogwood Smocked Blouse",
    price: 4800,
    category: "Tops",
    imageUrl: "https://placehold.co/400x500/F4B8C1/white?text=Smocked+Blouse",
    badge: "New",
    shortDescription:
      "Smocked, romantic, and ready for Sunday brunch or a Saturday ride. The Dogwood Blouse is our prettiest top yet.",
  },

  // ── Bottoms ───────────────────────────────────────────────────────────────
  {
    id: "p6",
    name: "Georgia Peach Wide-Leg Pants",
    price: 6400,
    category: "Bottoms",
    imageUrl: "https://placehold.co/400x500/F4B8C1/white?text=Wide-Leg+Pants",
    badge: "New",
    shortDescription:
      "Flowy wide-leg pants in the warmest peach linen. Equal parts chic and comfortable — which means perfect for everything.",
  },
  {
    id: "p7",
    name: "Honeysuckle Linen Shorts",
    price: 4200,
    category: "Bottoms",
    imageUrl: "https://placehold.co/400x500/F4B8C1/white?text=Linen+Shorts",
    badge: "Best Seller",
    shortDescription:
      "Light, cool, and just the right length for a breezy afternoon on the path. These linen shorts are your new summertime staple.",
  },
  {
    id: "p8",
    name: "Savannah Swing Skirt",
    price: 5600,
    category: "Bottoms",
    imageUrl: "https://placehold.co/400x500/F4B8C1/white?text=Swing+Skirt",
    shortDescription:
      "A midi skirt with a little twirl built right in. Elastic waist, flowy hem, and a blush-and-ivory print that says 'I woke up like this.'",
  },

  // ── Dresses ───────────────────────────────────────────────────────────────
  {
    id: "p9",
    name: "The Peachtree Sundress",
    price: 8800,
    category: "Dresses",
    imageUrl: "https://placehold.co/400x500/F4B8C1/white?text=Peachtree+Sundress",
    badge: "Best Seller",
    shortDescription:
      "Our most-loved dress — and for good reason. Smocked bodice, adjustable straps, and enough charm to carry you from brunch to sundown.",
  },
  {
    id: "p10",
    name: "Azalea Wrap Dress",
    price: 9400,
    category: "Dresses",
    imageUrl: "https://placehold.co/400x500/F4B8C1/white?text=Azalea+Wrap+Dress",
    badge: "New",
    shortDescription:
      "A wrap dress as flattering as it is gorgeous. The azalea print pops against every skin tone, and the adjustable tie waist means it fits like it was made for you.",
  },
  {
    id: "p11",
    name: "Camellia Maxi Dress",
    price: 11800,
    category: "Dresses",
    imageUrl: "https://placehold.co/400x500/F4B8C1/white?text=Camellia+Maxi",
    badge: "New",
    shortDescription:
      "Sweep into any room in this sweeping camellia maxi. Thin straps, flowing fabric, and a romantic silhouette made for golden-hour photos.",
  },
  {
    id: "p12",
    name: "Breezy Cart Path Dress",
    price: 7600,
    category: "Dresses",
    imageUrl: "https://placehold.co/400x500/F4B8C1/white?text=Cart+Path+Dress",
    shortDescription:
      "Short enough to show off your legs, sweet enough to wear to church. The Cart Path Dress is your summer do-everything frock.",
  },
  {
    id: "p13",
    name: "Southern Charm Mini",
    price: 8200,
    category: "Dresses",
    imageUrl: "https://placehold.co/400x500/F4B8C1/white?text=Southern+Charm+Mini",
    badge: "New",
    shortDescription:
      "A puff-sleeve mini in the creamiest cotton poplin. Flirty and fun, with a smocked back that fits just right.",
  },

  // ── Hats & Visors ─────────────────────────────────────────────────────────
  {
    id: "p14",
    name: "Cart Queen Visor",
    price: 3200,
    category: "Hats & Visors",
    imageUrl: "https://placehold.co/400x500/F4B8C1/white?text=Cart+Queen+Visor",
    badge: "Best Seller",
    shortDescription:
      "Claim your throne, darling. This structured visor with gold embroidery is what you wear when you mean business on the path.",
  },
  {
    id: "p15",
    name: "Peachtree Straw Hat",
    price: 4400,
    category: "Hats & Visors",
    imageUrl: "https://placehold.co/400x500/F4B8C1/white?text=Peachtree+Straw+Hat",
    badge: "New",
    shortDescription:
      "Wide-brim, blush ribbon, UPF 50+. The Peachtree Hat shades you in style whether you're at a derby or doing a double loop around the path.",
  },
  {
    id: "p16",
    name: "Fancy Nancy Visor",
    price: 2800,
    category: "Hats & Visors",
    imageUrl: "https://placehold.co/400x500/F4B8C1/white?text=Fancy+Nancy+Visor",
    shortDescription:
      "For the girl who accessorizes her accessories. This embroidered visor in soft blush is cute enough to wear off the path, too.",
  },
  {
    id: "p17",
    name: "Sweet Southern Sun Hat",
    price: 3800,
    category: "Hats & Visors",
    imageUrl: "https://placehold.co/400x500/F4B8C1/white?text=Sweet+Sun+Hat",
    shortDescription:
      "A floppy straw hat with a gold ribbon bow — the most Southern thing you'll ever put on your head. And we mean that as a compliment.",
  },

  // ── Bags & Totes ──────────────────────────────────────────────────────────
  {
    id: "p18",
    name: "The Cart Path Tote",
    price: 5800,
    category: "Bags & Totes",
    imageUrl: "https://placehold.co/400x500/F4B8C1/white?text=Cart+Path+Tote",
    badge: "Best Seller",
    shortDescription:
      "Roomy enough for your Saturday market haul, pretty enough for the club pool. Canvas with a gold foil Carts & Charm stamp on the front.",
  },
  {
    id: "p19",
    name: "Charm City Crossbody",
    price: 8800,
    category: "Bags & Totes",
    imageUrl: "https://placehold.co/400x500/F4B8C1/white?text=Charm+Crossbody",
    badge: "New",
    shortDescription:
      "Blush vegan leather, gold hardware, and just enough room for your phone, keys, and lip gloss. This crossbody goes everywhere you do.",
  },
  {
    id: "p20",
    name: "Peach Blossom Mini Bag",
    price: 7200,
    category: "Bags & Totes",
    imageUrl: "https://placehold.co/400x500/F4B8C1/white?text=Mini+Bag",
    shortDescription:
      "A micro bag with maximum charm. Structured silhouette, delicate floral clasp, and a convertible strap — feels like a little treasure.",
  },

  // ── Jewelry ───────────────────────────────────────────────────────────────
  {
    id: "p21",
    name: "Goldenrod Drop Earrings",
    price: 2800,
    category: "Jewelry",
    imageUrl: "https://placehold.co/400x500/F4B8C1/white?text=Drop+Earrings",
    badge: "New",
    shortDescription:
      "Dainty gold drops that catch the light on every turn. Light enough for all day, pretty enough to make you look like you planned the whole outfit.",
  },
  {
    id: "p22",
    name: "Southern Belle Pearl Necklace",
    price: 4200,
    category: "Jewelry",
    imageUrl: "https://placehold.co/400x500/F4B8C1/white?text=Pearl+Necklace",
    badge: "Best Seller",
    shortDescription:
      "A simple strand of freshwater pearls with an 18k gold-fill clasp. Wear it to brunch, wear it to the ball — it works every single time.",
  },
  {
    id: "p23",
    name: "Cart Queen Gold Bracelet",
    price: 5200,
    category: "Jewelry",
    imageUrl: "https://placehold.co/400x500/F4B8C1/white?text=Gold+Bracelet",
    shortDescription:
      "A delicate gold chain bracelet with a tiny cart charm. Stack it or wear it solo — either way, it's the cutest thing on your wrist.",
  },
  {
    id: "p24",
    name: "Peach Blossom Studs",
    price: 2400,
    category: "Jewelry",
    imageUrl: "https://placehold.co/400x500/F4B8C1/white?text=Peach+Studs",
    badge: "New",
    shortDescription:
      "Tiny enamel peach studs that are almost too cute to be real. Hypoallergenic, lightweight, and made for ears that appreciate the good things.",
  },

  // ── Sunglasses ────────────────────────────────────────────────────────────
  {
    id: "p25",
    name: "Peachtree Cat-Eye Sunnies",
    price: 3800,
    category: "Sunglasses",
    imageUrl: "https://placehold.co/400x500/F4B8C1/white?text=Cat-Eye+Sunnies",
    badge: "New",
    shortDescription:
      "A vintage-inspired cat-eye frame in warm rose that makes you look like you just stepped off a movie set. UV400 protection included.",
  },
  {
    id: "p26",
    name: "Magnolia Round Frames",
    price: 4400,
    category: "Sunglasses",
    imageUrl: "https://placehold.co/400x500/F4B8C1/white?text=Round+Frames",
    shortDescription:
      "Oversized round frames in creamy tortoise with gold accents. Effortlessly cool, unmistakably Southern.",
  },

  // ── Belts ─────────────────────────────────────────────────────────────────
  {
    id: "p27",
    name: "Goldenrod Woven Belt",
    price: 3400,
    category: "Belts",
    imageUrl: "https://placehold.co/400x500/F4B8C1/white?text=Woven+Belt",
    badge: "New",
    shortDescription:
      "A raffia-and-gold-thread woven belt that cinches any dress or skirt into something magical. Adjustable length, major statement energy.",
  },
  {
    id: "p28",
    name: "Peach Leather Belt",
    price: 4200,
    category: "Belts",
    imageUrl: "https://placehold.co/400x500/F4B8C1/white?text=Peach+Belt",
    shortDescription:
      "Genuine leather in the softest blush with a brushed gold buckle. The finishing touch your outfit didn't know it needed.",
  },

  // ── Scarves ───────────────────────────────────────────────────────────────
  {
    id: "p29",
    name: "Blush Garden Bandana",
    price: 2200,
    category: "Scarves",
    imageUrl: "https://placehold.co/400x500/F4B8C1/white?text=Garden+Bandana",
    badge: "New",
    shortDescription:
      "A square cotton scarf in blush-and-gold florals — tie it in your hair, loop it on your bag, or knot it around your neck. Endless possibilities.",
  },
  {
    id: "p30",
    name: "Southern Wind Silk Scarf",
    price: 4800,
    category: "Scarves",
    imageUrl: "https://placehold.co/400x500/F4B8C1/white?text=Silk+Scarf",
    shortDescription:
      "100% silk in a hand-painted peach and blush pattern. Light as air, twice as beautiful. Tied loosely around the neck is the only way.",
  },
];

export default products;
