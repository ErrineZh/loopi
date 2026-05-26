import type { Product, Testimonial } from '../types'

// Demo photographs sourced from live handmade listings for visual prototyping.
// Confirm licensing with each image owner before a production launch.
const DAISY_CLIP = 'https://i.etsystatic.com/33325447/r/il/eecae2/5773055242/il_794xN.5773055242_goj1.jpg'
const BLOSSOM_CLIP = 'https://i.etsystatic.com/20736769/r/il/c1f360/6332436708/il_1588xN.6332436708_jnmh.jpg'
const STRAWBERRY_CLIP = 'https://i.etsystatic.com/50282581/r/il/8290b5/6626150484/il_794xN.6626150484_jr8w.jpg'
const LILAC_CLIP = 'https://i.etsystatic.com/64244265/r/il/b9e34c/7645040640/il_1588xN.7645040640_m2d8.jpg'
const SCRUNCHIE_1 = 'https://images.asos-media.com/products/asos-design-handmade-crochet-scrunchie-in-pink/208701866-1-pinkmulti?$n_960w$&wid=952&fit=constrain'
const SCRUNCHIE_2 = 'https://images.unsplash.com/photo-1671272980311-9055ae800653?w=800&q=82'
const GIFT_1 = 'https://images.unsplash.com/photo-1778686568681-699398da3b65?w=800&q=82'
const GIFT_2 = 'https://images.unsplash.com/photo-1646182504831-57f41a74318f?w=800&q=82'
const YARN_HOOK = 'https://images.unsplash.com/photo-1648005539099-709d5be525fb?w=800&q=82'
const YARN_BALLS = 'https://images.unsplash.com/photo-1530396333989-24c5b8f805dd?w=800&q=82'
const KNIT_TEXTURE = 'https://images.unsplash.com/photo-1502245610427-c7abdffde91b?w=800&q=82'

export const landingMedia = {
  hero: BLOSSOM_CLIP,
  story: STRAWBERRY_CLIP,
  daisy: DAISY_CLIP,
  blossom: BLOSSOM_CLIP,
  strawberry: STRAWBERRY_CLIP,
  lilac: LILAC_CLIP,
}

export const products: Product[] = [
  {
    id: 'hc-001',
    name: 'Daisy Hair Clip',
    price: 12.9,
    category: 'hair-clips',
    categoryLabel: 'Hair Clips',
    image: DAISY_CLIP,
    images: [DAISY_CLIP, BLOSSOM_CLIP, STRAWBERRY_CLIP, LILAC_CLIP],
    description:
      'Handmade crochet hair clip with daisy flowers. Lightweight and gentle on your hair.',
    rating: 4.9,
    reviewCount: 84,
    colors: ['#D4B896', '#D98B8B', '#7E8F72', '#C4A882'],
    isNew: true,
    materials:
      '100% organic cotton yarn, nickel-free alligator clip base. Each piece is hand-crocheted and may have slight variations.',
    careGuide:
      'Spot clean with a damp cloth. Reshape while damp and lay flat to dry. Avoid prolonged exposure to direct sunlight.',
    details:
      'Approximate size: 6 cm wide. Weight: 8 g. Comes in a biodegradable kraft paper sleeve.',
    shippingInfo:
      'Ships within 2–3 business days. Free standard shipping on orders over $60. Express shipping available at checkout.',
  },
  {
    id: 'hc-002',
    name: 'Rose Petal Clip',
    price: 12.9,
    category: 'hair-clips',
    categoryLabel: 'Hair Clips',
    image: BLOSSOM_CLIP,
    images: [BLOSSOM_CLIP, DAISY_CLIP, KNIT_TEXTURE],
    description:
      'A set of four crocheted daisy bobby pins — perfect for everyday wear or gifting. Lightweight and secure, with a pop of handmade charm.',
    rating: 4.8,
    reviewCount: 62,
    colors: ['#FAF6EF', '#D98B8B', '#7E8F72', '#E8C9A0'],
    isBestseller: true,
    materials:
      'Cotton-blend yarn, stainless steel bobby pins. Flowers are individually hand-crocheted and glued with waterproof adhesive.',
    careGuide:
      'Keep dry. Spot clean only. Store in the included pouch to maintain shape.',
    details: 'Set of 4 pins. Each flower approx. 2 cm. Packaged in a reusable muslin pouch.',
    shippingInfo:
      'Ships within 2–3 business days. Free standard shipping on orders over $60.',
  },
  {
    id: 'sc-001',
    name: 'Blossom Scrunchie',
    price: 14.9,
    category: 'scrunchies',
    categoryLabel: 'Scrunchies',
    image: SCRUNCHIE_1,
    images: [SCRUNCHIE_1, SCRUNCHIE_2, YARN_BALLS],
    description:
      'A satisfyingly chunky crocheted scrunchie that holds hair securely without creasing. The open weave gives it an airy, textural look.',
    rating: 5.0,
    reviewCount: 119,
    colors: ['#D4B896', '#7E8F72', '#3F352D', '#D98B8B'],
    isNew: true,
    isBestseller: true,
    materials:
      'Stretchy cotton blend yarn over a wide elastic band. Gentle on all hair types.',
    careGuide:
      'Hand wash in cool water with mild detergent. Reshape and air dry flat. Do not tumble dry.',
    details: 'One size fits most. Diameter approx. 8 cm. Hair-friendly wide elastic interior.',
    shippingInfo:
      'Ships within 2–3 business days. Free standard shipping on orders over $60.',
  },
  {
    id: 'sc-002',
    name: 'Mini Puff Scrunchie',
    price: 10,
    category: 'scrunchies',
    categoryLabel: 'Scrunchies',
    image: SCRUNCHIE_2,
    images: [SCRUNCHIE_2, SCRUNCHIE_1, KNIT_TEXTURE],
    description:
      'A petite puffy scrunchie with a bobbled texture — subtle enough for work, sweet enough for a day out. Available in muted, earthy tones.',
    rating: 4.7,
    reviewCount: 47,
    colors: ['#E8DED2', '#C4A882', '#D98B8B', '#7E8F72'],
    materials:
      'Soft merino-blend yarn over a thin elastic. The puff texture is created by hand-crocheted bobble stitches.',
    careGuide:
      'Hand wash gently in cool water. Lay flat to dry. Avoid wringing to preserve the bobble texture.',
    details: 'Diameter approx. 6 cm. Lighter and more delicate than the Chunky Braid.',
    shippingInfo:
      'Ships within 2–3 business days. Free standard shipping on orders over $60.',
  },
  {
    id: 'gs-001',
    name: 'Sweet Duo Gift Set',
    price: 28,
    category: 'gift-sets',
    categoryLabel: 'Gift Sets',
    image: GIFT_1,
    images: [GIFT_1, GIFT_2, YARN_HOOK],
    description:
      'Two of our bestsellers wrapped in a linen ribbon and tucked into a kraft gift box. A ready-to-give present for anyone who appreciates handmade things.',
    rating: 4.9,
    reviewCount: 38,
    colors: ['#FAF6EF'],
    isBestseller: true,
    materials:
      'Includes one Chunky Braid Scrunchie and one Petal Claw Clip. Packed in a recycled kraft box with tissue and a handwritten tag.',
    careGuide: 'Care instructions included in the box for each item.',
    details:
      'Box dimensions: 12 × 9 × 4 cm. Ready to gift — no extra wrapping needed. Personalised message card available at checkout.',
    shippingInfo:
      'Ships within 2–3 business days. Free standard shipping on orders over $60. Gift wrapping included.',
  },
  {
    id: 'gs-002',
    name: 'Full Collection Set',
    price: 52,
    category: 'gift-sets',
    categoryLabel: 'Gift Sets',
    image: GIFT_2,
    images: [GIFT_2, GIFT_1, YARN_BALLS],
    description:
      'The full Loopi experience: a claw clip, two scrunchies, and a bobby pin set, all nestled in our signature gift box. The perfect treat-yourself or gift-for-her.',
    rating: 4.8,
    reviewCount: 21,
    colors: ['#FAF6EF'],
    isNew: true,
    materials:
      'Includes Petal Claw Clip, Chunky Braid Scrunchie, Mini Puff Scrunchie, and Daisy Bobby Pin Set. Signature kraft box, tissue, ribbon, and care card.',
    careGuide: 'Individual care cards included for each item.',
    details:
      'Box dimensions: 18 × 14 × 5 cm. Free personalised message card. Ships as a single package.',
    shippingInfo:
      'Ships within 3–5 business days for gift sets. Free standard shipping. Express available.',
  },
  {
    id: 'ac-001',
    name: 'Strawberry Hair Clip',
    price: 12.9,
    category: 'hair-clips',
    categoryLabel: 'Hair Clips',
    image: STRAWBERRY_CLIP,
    images: [STRAWBERRY_CLIP, DAISY_CLIP, YARN_HOOK],
    description:
      'A sweet strawberry crochet clip with hand-stitched leaves and a secure metal base for everyday styling.',
    rating: 4.6,
    reviewCount: 33,
    colors: ['#D4B896', '#E8DED2', '#7E8F72', '#D98B8B'],
    isNew: true,
    materials:
      'Soft cotton yarn and a sturdy snap clip, finished by hand.',
    careGuide:
      'Spot clean gently and let dry flat. Avoid soaking the metal clip.',
    details: 'Approximate length: 6 cm. Lightweight snap clip base.',
    shippingInfo:
      'Ships within 2–3 business days. Free standard shipping on orders over $60.',
  },
  {
    id: 'ac-002',
    name: 'Lilac Hair Clip',
    price: 12.9,
    category: 'hair-clips',
    categoryLabel: 'Hair Clips',
    image: LILAC_CLIP,
    images: [LILAC_CLIP, BLOSSOM_CLIP, KNIT_TEXTURE],
    description:
      'A pair of lilac crochet clips finished with petite daisies for an easy, soft-color accent.',
    rating: 4.7,
    reviewCount: 29,
    colors: ['#FAF6EF', '#D98B8B', '#7E8F72', '#D4B896'],
    isNew: true,
    materials:
      'Cotton yarn and metal snap clips, stitched and assembled by hand.',
    careGuide:
      'Spot clean only. Do not wet fully — the starch finish may soften. Store flat.',
    details: 'Set of two clips. Approximate length: 6 cm each. Ships in a kraft sleeve.',
    shippingInfo:
      'Ships within 2–3 business days. Free standard shipping on orders over $60.',
  },
]

export const newArrivals = [products[0], products[2], products[6], products[7]]
export const bestsellers = products.filter((p) => p.isBestseller)

export const testimonials: Testimonial[] = [
  {
    id: 't1',
    name: 'May',
    location: '',
    rating: 5,
    text: 'The clips are even cuter in person! So well made and they stay in perfectly.',
    avatar: 'https://i.pravatar.cc/80?img=47',
  },
  {
    id: 't2',
    name: 'Sarah',
    location: '',
    rating: 5,
    text: 'I love the soft colors and the packaging is so thoughtful. Will definitely order again!',
    avatar: 'https://i.pravatar.cc/80?img=32',
  },
  {
    id: 't3',
    name: 'Jess',
    location: '',
    rating: 5,
    text: 'You can really feel the love in every detail. My new favorite accessories!',
    avatar: 'https://i.pravatar.cc/80?img=25',
  },
]
