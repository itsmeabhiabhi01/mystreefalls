// Central property configuration & local content for Mystree Falls — Poondi, Kodaikanal.
export const PROPERTY = {
  name: "Mystree Falls",
  tagline: "Mud House Amidst Waterfalls & Farms",
  bio: "Mud house amidst waterfalls and farms, surrounded with village view and forest in Poondi, Kodaikanal.",
  location: "Poondi, Kodaikanal, Tamil Nadu",
  shortAddress: "Poondi Village, Kodaikanal Hills, Dindigul District, Tamil Nadu 624103",
  whatsappNumber: "917907340177",
  displayPhone: "+91 79073 40177",
  phones: [
    { raw: "7907340177", display: "+91 79073 40177", tel: "+917907340177", whatsapp: "917907340177" },
    { raw: "6363536990", display: "+91 63635 36990", tel: "+916363536990", whatsapp: "916363536990" },
  ],
  instagramHandle: "@mudhouse.poondi.kodaikanal",
  instagramUrl: "https://www.instagram.com/mudhouse.poondi.kodaikanal/",
};

export function buildWhatsAppUrl({
  accommodation = "",
  customText = "",
  phoneNumber = PROPERTY.whatsappNumber,
} = {}) {
  let body = customText;
  if (!body) {
    const lines = [
      `Hello! I am interested in staying at Mystree Falls (Mud House) in Poondi, Kodaikanal.`,
    ];
    if (accommodation) {
      lines.push(`Interested in: ${accommodation}`);
    }
    lines.push(`Please share more details.`);
    body = lines.join("\n");
  }
  return `https://wa.me/${phoneNumber}?text=${encodeURIComponent(body)}`;
}

export const ACCOMMODATIONS = [
  {
    id: "shola-canopy-cottage",
    name: "Shola Canopy Cottage",
    subtitle: "Private stone & timber sanctuary",
    description:
      "Tucked beneath ancient shola trees with a private sit-out facing the drifting mist. Crafted with local granite, warm teak, and wide glass openings that bring the forest indoors.",
    capacity: "2 – 3 Guests",
    maxGuests: 3,
    size: "480 sq. ft.",
    view: "Misty Shola Forest & Valley",
    image: "/media/mudhouse-stay-01.jpg",
    amenities: [
      "King-size teak bed",
      "Private misty veranda",
      "24/7 hot water",
      "Home-cooked breakfast option",
      "Heater on request",
      "Complimentary estate walk",
    ],
  },
  {
    id: "mist-valley-suite",
    name: "Mist Valley Suite",
    subtitle: "Panoramic ridge-facing suite",
    description:
      "Wake up to clouds drifting across your floor-to-ceiling window. Designed for couples and solo writers seeking quiet mornings, warm linen, and uninterrupted valley views.",
    capacity: "2 Guests",
    maxGuests: 2,
    size: "420 sq. ft.",
    view: "Poondi Ridge & Sunrise Slope",
    image: "/media/mudhouse-dreams-02.jpg",
    amenities: [
      "Floor-to-ceiling hill view",
      "Handcrafted oak & linen",
      "Pour-over Nilgiri tea & coffee",
      "Hot water & cozy blankets",
      "Reading nook",
      "High-speed Wi-Fi",
    ],
  },
  {
    id: "forest-family-pavilion",
    name: "Forest Edge Family Pavilion",
    subtitle: "Spacious two-bay hillside retreat",
    description:
      "An expansive homestay wing built for families and close friends. Features interconnected sleeping quarters, a shared stone hearth lounge, and direct access to the garden lawn.",
    capacity: "4 – 6 Guests",
    maxGuests: 6,
    size: "760 sq. ft.",
    view: "Garden Lawn & Waterfall Trail",
    image: "/media/mudhouse-poondi-04.jpg",
    amenities: [
      "2 interconnected bedrooms",
      "Private lawn sit-out",
      "Campfire access (on request)",
      "Family dining space",
      "24/7 hot water",
      "Secure parking",
    ],
  },
];

export const EXPERIENCES = [
  {
    id: "misty-mornings",
    title: "Misty Mountain Mornings",
    tag: "06:00 AM – 08:30 AM",
    description:
      "Step onto the veranda with a steaming cup of South Indian filter coffee as silver-white mist rolls silently through the Poondi valleys.",
    image: "/media/poondi-sunrise.jpg",
  },
  {
    id: "waterfall-walks",
    title: "Shola & Waterfall Nature Walks",
    tag: "Guided Estate Trail",
    description:
      "Follow mossy stone paths shaded by ferns and eucalyptus to quiet seasonal cascades and hidden forest streams.",
    image: "/media/mystree-waterfalls.jpg",
  },
  {
    id: "sunrise-sunset",
    title: "Sunrise & Golden Hour Ridges",
    tag: "Panoramic Overlooks",
    description:
      "Watch the first golden rays pierce low valley clouds over terraced hillsides, and linger as twilight paints the Western Ghats in deep indigo.",
    image: "/media/poondi-view.jpg",
  },
  {
    id: "campfire-evenings",
    title: "Evening Campfire Under the Stars",
    tag: "Available on Request",
    description:
      "Gather around a warm stone firepit on crisp Kodaikanal evenings with acoustic quiet, hot soup, and clear mountain skies.",
    image: "/media/mudhouse-happiness-03.jpg",
  },
  {
    id: "family-holidays",
    title: "Peaceful Family Holidays",
    tag: "Slow Living",
    description:
      "Unplug from screens in a safe, unhurried green sanctuary where children explore gardens and elders savour warm hospitality.",
    image: "/media/poondi-village.jpg",
  },
  {
    id: "photography",
    title: "Photography & Sightseeing",
    tag: "Western Ghats Flora",
    description:
      "Capture endemic shola birds, dramatic cloud inversions, and the timeless rural charm of Poondi village.",
    image: "/media/poondi-magical.jpg",
  },
];

export const GALLERY_ITEMS = [
  {
    id: 1,
    type: "video",
    src: "/media/mudhouse-stay-01.mp4",
    poster: "/media/mudhouse-stay-01.jpg",
    title: "Mud House Amidst Waterfalls & Farms",
    category: "Cottages",
  },
  {
    id: 2,
    type: "video",
    src: "/media/mystree-waterfalls.mp4",
    poster: "/media/mystree-waterfalls.jpg",
    title: "Mystree Waterfalls Trail",
    category: "Experiences",
  },
  {
    id: 3,
    type: "video",
    src: "/media/poondi-cinematic.mp4",
    poster: "/media/poondi-cinematic.jpg",
    title: "Poondi in Cinematic Mist",
    category: "Landscapes",
  },
  {
    id: 4,
    type: "video",
    src: "/media/mudhouse-dreams-02.mp4",
    poster: "/media/mudhouse-dreams-02.jpg",
    title: "Slow Mornings at the Mud House",
    category: "Cottages",
  },
  {
    id: 5,
    type: "video",
    src: "/media/poondi-village.mp4",
    poster: "/media/poondi-village.jpg",
    title: "Poondi Interior Village & Farms",
    category: "Landscapes",
  },
  {
    id: 6,
    type: "video",
    src: "/media/poondi-sunrise.mp4",
    poster: "/media/poondi-sunrise.jpg",
    title: "Golden Sunrise Over Poondi",
    category: "Mornings",
  },
  {
    id: 7,
    type: "video",
    src: "/media/mudhouse-happiness-03.mp4",
    poster: "/media/mudhouse-happiness-03.jpg",
    title: "Peaceful Life in the Hills",
    category: "Experiences",
  },
  {
    id: 8,
    type: "video",
    src: "/media/poondi-magical.mp4",
    poster: "/media/poondi-magical.jpg",
    title: "Magical Poondi Valley",
    category: "Landscapes",
  },
  {
    id: 9,
    type: "video",
    src: "/media/mudhouse-poondi-04.mp4",
    poster: "/media/mudhouse-poondi-04.jpg",
    title: "Mud House & Forest Surroundings",
    category: "Cottages",
  },
  {
    id: 10,
    type: "video",
    src: "/media/poondi-peace.mp4",
    poster: "/media/poondi-peace.jpg",
    title: "Village Peace & Quiet Trails",
    category: "Mornings",
  },
  {
    id: 11,
    type: "image",
    src: "/media/poondi-view.jpg",
    title: "Panoramic Poondi Ridge View",
    category: "Landscapes",
  },
  {
    id: 12,
    type: "image",
    src: "/media/poondi-untouched.jpg",
    title: "Untouched Shola Valley",
    category: "Landscapes",
  },
  {
    id: 13,
    type: "image",
    src: "/media/mudhouse-vibes-05.jpg",
    title: "Mud House Hospitality",
    category: "Experiences",
  },
  {
    id: 14,
    type: "image",
    src: "/media/poondi-calm.jpg",
    title: "Morning Calm in Poondi",
    category: "Mornings",
  },
];

export const ATTRACTIONS = [
  {
    name: "Poondi Village & Reservoir",
    distance: "5 – 10 mins",
    highlight: "Terraced farms, quiet lakeside walks, and authentic hill-village life.",
    image: "/media/poondi-cinematic.jpg",
  },
  {
    name: "Mannavanur Lake & Eco-Park",
    distance: "20 mins",
    highlight: "Rolling grasslands, sheep meadows, and serene coracle-friendly waters.",
    image: "/media/poondi-valley.jpg",
  },
  {
    name: "Kukkal Caves & Shola Forest",
    distance: "25 mins",
    highlight: "Ancient rock shelters framed by untouched high-altitude shola woodland.",
    image: "/media/poondi-untouched.jpg",
  },
  {
    name: "Kodaikanal Town & Coaker's Walk",
    distance: "50 mins",
    highlight: "Iconic cliffside promenade, Pillar Rocks, Pine Forest, and Bryant Park.",
    image: "/media/kodai-nature.jpg",
  },
];

export const HOSPITALITY_PILLARS = [
  {
    title: "Personal Owner Hosting",
    detail:
      "Every enquiry is answered directly by our family on WhatsApp — no automated bots, no middlemen, just genuine care before you even arrive.",
  },
  {
    title: "Unhurried Silence & Clean Air",
    detail:
      "Set well away from crowded town traffic in Poondi's green belt, where birdcalls and rustling eucalyptus replace city noise.",
  },
  {
    title: "Warm, Earth-Rooted Comfort",
    detail:
      "Crisp linens, steaming hot water, locally inspired home-style meals on request, and cozy rooms tailored for Kodaikanal's cool evenings.",
  },
];

