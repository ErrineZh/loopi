import { Link } from 'react-router-dom'
import ProductCard, { StarRating } from '../components/ProductCard'
import FeatureCard from '../components/FeatureCard'
import TestimonialCard from '../components/TestimonialCard'
import { useCart } from '../context/CartContext'
import { landingMedia, newArrivals, testimonials } from '../data/products'

export default function Home() {
  return (
    <main className="relative mx-auto max-w-[1510px] bg-cream xl:pr-[365px]">
      <div className="overflow-hidden">
        <HeroSection />
        <FeaturesSection />
        <NewArrivalsSection />
        <BrandStorySection />
        <TestimonialsSection />
      </div>
      <ShowcaseRail />
    </main>
  )
}

function HeroSection() {
  return (
    <section className="overflow-hidden border-b border-border/50">
      <div className="grid min-h-[330px] grid-cols-[49%_51%] md:min-h-[548px]">
        <div className="flex flex-col justify-center px-5 py-8 sm:px-10 lg:pl-[82px]">
          <h1 className="font-serif text-[23px] leading-[1.24] tracking-[-0.03em] text-brown sm:text-4xl md:text-[47px]">
            Handmade crochet
            <br />
            accessories for
            <br />
            <span className="text-blush">soft everyday</span>
            <br />
            moments
          </h1>
          <p className="mt-5 hidden max-w-[312px] font-sans text-[13px] leading-7 text-brown-light sm:block">
            Shop cozy hair clips, scrunchies, and small handmade pieces crafted with care.
          </p>
          <div className="mt-6 flex flex-col items-start gap-2.5 sm:mt-8 sm:flex-row">
            <Link
              to="/shop?new=true"
              className="rounded-md bg-sage px-3 py-2.5 font-sans text-[9px] font-semibold text-white transition-colors hover:bg-sage-dark sm:px-6 sm:py-3.5 sm:text-[12px]"
            >
              Shop New Arrivals
            </Link>
            <Link
              to="/shop"
              className="rounded-md border border-[#D8CCBE] bg-card/50 px-3 py-2.5 font-sans text-[9px] font-medium text-brown transition-colors hover:border-sage hover:text-sage sm:px-6 sm:py-3.5 sm:text-[12px]"
            >
              Explore Collections
            </Link>
          </div>
        </div>
        <div className="relative bg-[#F2E9DF]">
          <img
            src={landingMedia.hero}
            alt="Crochet flower clips arranged by hand"
            className="absolute inset-0 h-full w-full object-cover object-center"
          />
          <div className="absolute inset-y-0 left-0 w-16 bg-gradient-to-r from-cream/40 to-transparent" />
        </div>
      </div>
    </section>
  )
}

function FeaturesSection() {
  const features = [
    { icon: <HeartIcon />, title: 'Handmade', description: 'Each piece is crafted with love.' },
    { icon: <CloudIcon />, title: 'Soft & Gentle', description: 'Made with soft yarn, gentle on your hair.' },
    { icon: <FlowerIcon />, title: 'Small Batch', description: 'Limited quantities, uniquely yours.' },
    { icon: <GiftIcon />, title: 'Thoughtful Packaging', description: 'Perfect for gifting and special moments.' },
  ]

  return (
    <section className="border-b border-border/45 bg-[#F7F1EA]">
      <div className="grid grid-cols-2 divide-x divide-border/55 md:grid-cols-4">
        {features.map((feature) => (
          <FeatureCard key={feature.title} {...feature} />
        ))}
      </div>
    </section>
  )
}

function NewArrivalsSection() {
  return (
    <section className="px-5 pb-14 pt-12 sm:px-10 md:pb-16 md:pt-16 lg:px-[82px]">
      <div className="mb-8 flex items-end justify-between md:mb-10">
        <h2 className="font-serif text-[25px] tracking-[-0.025em] text-brown">New Arrivals</h2>
        <Link to="/shop" className="font-sans text-[12px] font-medium text-brown transition-colors hover:text-sage">
          View all
        </Link>
      </div>
      <div className="grid grid-cols-2 gap-4 sm:grid-cols-4 sm:gap-5">
        {newArrivals.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </section>
  )
}

function BrandStorySection() {
  return (
    <section id="about" className="px-5 pb-14 sm:px-10 md:pb-16 lg:px-[82px]">
      <div className="grid overflow-hidden rounded-lg bg-[#F5EEE7] sm:grid-cols-[1fr_1.1fr]">
        <div className="relative min-h-[270px] sm:min-h-[370px]">
          <img src={landingMedia.story} alt="Handmade crochet accessory presentation" className="absolute inset-0 h-full w-full object-cover" />
        </div>
        <div className="relative flex flex-col justify-center px-8 py-10 sm:px-12">
          <DaisyStem />
          <h2 className="font-serif text-[30px] leading-[1.25] tracking-[-0.03em] text-brown">
            Made with love,
            <br />
            just for you.
          </h2>
          <p className="mt-6 max-w-[285px] font-sans text-[12px] leading-[1.85] text-brown-light">
            Every Loopi piece is handmade using soft, high-quality yarn. Little details, gentle colors, and cozy
            textures - made to brighten your everyday moments.
          </p>
          <Link to="/shop" className="mt-7 w-fit rounded-md bg-sage px-7 py-3 font-sans text-[12px] font-medium text-white hover:bg-sage-dark">
            Our Story
          </Link>
        </div>
      </div>
    </section>
  )
}

function TestimonialsSection() {
  return (
    <section className="px-5 pb-[78px] sm:px-10 lg:px-[82px]">
      <h2 className="mb-9 font-serif text-[25px] tracking-[-0.025em] text-brown">What our customers say</h2>
      <div className="grid gap-5 md:grid-cols-3">
        {testimonials.map((testimonial) => (
          <TestimonialCard key={testimonial.id} testimonial={testimonial} />
        ))}
      </div>
      <div className="mt-9 flex justify-center gap-2">
        <span className="h-2 w-2 rounded-full bg-sage" />
        <span className="h-2 w-2 rounded-full border border-sage-light" />
        <span className="h-2 w-2 rounded-full border border-sage-light" />
      </div>
    </section>
  )
}

function ShowcaseRail() {
  const { addToCart } = useCart()
  const featured = newArrivals[0]

  return (
    <aside className="absolute right-6 top-9 hidden w-[326px] xl:block">
      <div className="paper-shadow overflow-hidden rounded-[15px] border border-border bg-card">
        <div className="flex items-center justify-between border-b border-border px-6 py-5">
          <span className="flex items-center gap-1 font-serif text-[22px] font-semibold tracking-[-0.05em] text-brown">
            Loopi <MiniFlower />
          </span>
          <div className="flex items-center gap-3 text-brown-light">
            <SearchSmall />
            <BagSmall />
            <span className="text-sm">=</span>
          </div>
        </div>
        <div className="px-6 pb-6 pt-5">
          <p className="mb-5 font-sans text-[9px] text-brown-light">Home &nbsp;/&nbsp; Hair Clips &nbsp;/&nbsp; Daisy Hair Clip</p>
          <img src={featured.image} alt={featured.name} className="h-[292px] w-full rounded-md object-cover" />
          <div className="mt-4 flex gap-2">
            {featured.images.map((image) => (
              <img key={image} src={image} alt="" className="h-10 w-10 rounded border border-border object-cover" />
            ))}
            <span className="ml-auto pt-3 text-brown-light">&gt;</span>
          </div>
          <h2 className="mt-7 font-serif text-[20px] text-brown">{featured.name}</h2>
          <p className="mt-2 font-sans text-[14px] font-semibold text-brown">${featured.price.toFixed(2)}</p>
          <div className="mt-4 flex items-center gap-2">
            <StarRating rating={featured.rating} />
            <span className="font-sans text-[10px] text-brown-light">({featured.reviewCount} reviews)</span>
          </div>
          <p className="mt-5 font-sans text-[11px] leading-[1.75] text-brown-light">{featured.description}</p>
          <p className="mb-3 mt-6 font-sans text-[11px] font-semibold text-brown">Color</p>
          <div className="flex gap-3">
            {featured.colors.map((color) => (
              <span key={color} className="h-5 w-5 rounded-full border-2 border-card ring-1 ring-border" style={{ backgroundColor: color }} />
            ))}
          </div>
          <p className="mb-3 mt-6 font-sans text-[11px] font-semibold text-brown">Quantity</p>
          <div className="flex h-10 w-[130px] items-center justify-around rounded-md border border-border font-sans text-[12px] text-brown-light">
            <span>-</span><span className="text-brown">1</span><span>+</span>
          </div>
          <button
            type="button"
            onClick={() => addToCart(featured, featured.colors[0])}
            className="mt-7 w-full rounded-md bg-sage py-4 font-sans text-[12px] font-medium text-white transition-colors hover:bg-sage-dark"
          >
            Add to Cart
          </button>
          <Link to={`/product/${featured.id}`} className="mt-3 block rounded-md border border-border py-4 text-center font-sans text-[12px] font-medium text-brown">
            Buy it now
          </Link>
          <button type="button" className="mt-6 flex w-full items-center justify-center gap-2 font-sans text-[11px] text-brown-light">
            <HeartIcon /> Add to wishlist
          </button>
          <div className="mt-7 border-t border-border">
            {['Details', 'Materials', 'Care Guide', 'Shipping'].map((label) => (
              <div key={label} className="flex items-center justify-between border-b border-border py-4 font-sans text-[11px] text-brown">
                {label} <span className="text-brown-light">v</span>
              </div>
            ))}
          </div>
        </div>
        <div className="grid grid-cols-3 border-t border-border bg-[#F7F1EA] px-5 py-6">
          <MiniTrust icon={<HeartIcon />} title="Handmade" detail="with love" />
          <MiniTrust icon={<CloudIcon />} title="Soft &" detail="Gentle" />
          <MiniTrust icon={<FlowerIcon />} title="Small" detail="Batch" />
        </div>
      </div>
      <PhonePreview />
    </aside>
  )
}

function MiniTrust({ icon, title, detail }: { icon: React.ReactNode; title: string; detail: string }) {
  return (
    <div className="flex flex-col items-center gap-2 text-center text-brown-light">
      {icon}
      <span className="font-sans text-[9px] leading-4">{title}<br />{detail}</span>
    </div>
  )
}

function PhonePreview() {
  return (
    <div className="paper-shadow relative mt-[72px] h-[585px] overflow-hidden rounded-[38px] border-[3px] border-[#433E38] bg-card">
      <div className="absolute left-1/2 top-0 h-[16px] w-[95px] -translate-x-1/2 rounded-b-xl bg-[#443F3A]" />
      <div className="px-5 pb-5 pt-9">
        <div className="mb-5 flex items-center justify-between">
          <span className="font-serif text-[17px] font-semibold text-brown">Loopi</span>
          <div className="flex items-center gap-3 text-brown-light"><SearchSmall /><BagSmall /><span className="text-xs">=</span></div>
        </div>
        <div className="grid h-[145px] grid-cols-[48%_52%] overflow-hidden bg-cream">
          <div className="flex flex-col justify-center pl-1">
            <p className="font-serif text-[15px] leading-[1.25] text-brown">
              Handmade crochet
              <br />accessories for
              <br /><span className="text-blush">soft everyday</span>
              <br />moments
            </p>
            <span className="mt-3 w-fit rounded bg-sage px-2 py-1.5 font-sans text-[6px] text-white">Shop New Arrivals</span>
          </div>
          <img src={landingMedia.hero} alt="" className="h-full w-full object-cover" />
        </div>
        <div className="mb-4 mt-8 flex items-center justify-between">
          <span className="font-serif text-[14px] text-brown">New Arrivals</span>
          <span className="font-sans text-[7px] text-brown-light">View all</span>
        </div>
        <div className="grid grid-cols-2 gap-3">
          {newArrivals.slice(0, 2).map((product) => (
            <div key={product.id}>
              <img src={product.image} alt="" className="h-[125px] w-full rounded object-cover" />
              <p className="mt-2 font-sans text-[8px] text-brown">{product.name}</p>
              <p className="mt-1 font-sans text-[8px] text-brown">${product.price.toFixed(2)}</p>
            </div>
          ))}
        </div>
        <div className="mt-8 grid grid-cols-[1fr_85px] gap-4 border-t border-border pt-5">
          <p className="font-serif text-[15px] leading-tight text-brown">Made with love,<br />just for you.</p>
          <img src={landingMedia.story} alt="" className="h-20 w-full rounded object-cover" />
        </div>
      </div>
    </div>
  )
}

function MiniFlower() {
  return (
    <svg className="text-sage" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
      <circle cx="12" cy="12" r="2" />
      <path d="M12 9C9 7 9 3 12 2c3 1 3 5 0 7ZM15 12c2-3 6-3 7 0-1 3-5 3-7 0ZM12 15c3 2 3 6 0 7-3-1-3-5 0-7ZM9 12c-2 3-6 3-7 0 1-3 5-3 7 0Z" />
    </svg>
  )
}

function SearchSmall() {
  return <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6"><circle cx="11" cy="11" r="7" /><path d="m20 20-4-4" /></svg>
}

function BagSmall() {
  return <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6"><path d="M5 8h14l1 13H4L5 8Z" /><path d="M9 8a3 3 0 0 1 6 0" /></svg>
}

function DaisyStem() {
  return (
    <svg className="absolute right-9 top-12 text-[#D8B78F]" width="52" height="105" viewBox="0 0 52 105" fill="none" stroke="currentColor" strokeWidth="1.2">
      <path d="M24 36c2 19 2 39-2 65M24 66C13 58 9 61 8 72c9 1 14-2 16-6ZM23 80c9-11 16-11 19-5-5 9-12 10-19 5Z" />
      <circle cx="24" cy="24" r="5" />
      <path d="M24 19C19 3 27 1 29 12c7-10 13-4 6 5 12 0 12 8 0 9 8 9 1 15-6 5-3 12-11 10-6-3-12 8-17 1-7-5-13-6-13-7 0-7 7-9 13-6-4-13 5-16 8-5Z" />
    </svg>
  )
}

function HeartIcon() {
  return <svg width="23" height="23" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.45"><path d="M20.7 5a5.1 5.1 0 0 0-7.2 0L12 6.5 10.5 5a5.1 5.1 0 1 0-7.2 7.2L12 21l8.7-8.8A5.1 5.1 0 0 0 20.7 5Z" /></svg>
}

function CloudIcon() {
  return <svg width="23" height="23" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.45"><path d="M18.2 10.4A6.3 6.3 0 0 0 6 11.5 4.3 4.3 0 0 0 7 20h11a4.8 4.8 0 1 0 .2-9.6Z" /></svg>
}

function FlowerIcon() {
  return (
    <svg width="23" height="23" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.45">
      <circle cx="12" cy="12" r="2.5" />
      <path d="M12 9C9 7 9 3 12 2c3 1 3 5 0 7ZM15 12c2-3 6-3 7 0-1 3-5 3-7 0ZM12 15c3 2 3 6 0 7-3-1-3-5 0-7ZM9 12c-2 3-6 3-7 0 1-3 5-3 7 0Z" />
    </svg>
  )
}

function GiftIcon() {
  return (
    <svg width="23" height="23" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.45">
      <path d="M4 11h16v11H4zM2.5 7h19v4h-19zM12 7v15M12 7c-5 0-6-2-5-4 1.8-2.3 5 1 5 4ZM12 7c5 0 6-2 5-4-1.8-2.3-5 1-5 4Z" />
    </svg>
  )
}
