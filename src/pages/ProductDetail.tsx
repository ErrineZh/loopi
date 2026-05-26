import { useState } from 'react'
import { useParams, Link } from 'react-router-dom'
import { products } from '../data/products'
import type { Product } from '../types'
import { useCart } from '../context/CartContext'
import { StarRating } from '../components/ProductCard'
import ProductCard from '../components/ProductCard'

export default function ProductDetail() {
  const { id } = useParams<{ id: string }>()
  const { addToCart } = useCart()

  const product = products.find((p) => p.id === id)

  if (!product) {
    return (
      <div className="min-h-screen bg-cream flex flex-col items-center justify-center gap-4">
        <p className="font-serif text-2xl text-brown">Product not found</p>
        <Link to="/shop" className="text-sage text-sm font-sans underline">Back to shop</Link>
      </div>
    )
  }

  const related = products
    .filter((p) => p.category === product.category && p.id !== product.id)
    .slice(0, 4)

  function handleAddToCart(color: string, qty: number) {
    addToCart(product!, color, qty)
  }

  return (
    <main className="bg-cream min-h-screen">
      {/* Breadcrumb */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
        <nav className="flex items-center gap-2 text-xs font-sans text-brown-light">
          <Link to="/" className="hover:text-sage transition-colors">Home</Link>
          <span>/</span>
          <Link to="/shop" className="hover:text-sage transition-colors">Shop</Link>
          <span>/</span>
          <Link to={`/shop?category=${product.category}`} className="hover:text-sage transition-colors">
            {product.categoryLabel}
          </Link>
          <span>/</span>
          <span className="text-brown truncate max-w-[160px]">{product.name}</span>
        </nav>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-20">
        <div className="grid lg:grid-cols-2 gap-10 lg:gap-16">
          <ImageGallery product={product} />
          <ProductInfo product={product} onAddToCart={handleAddToCart} />
        </div>

        {/* Related products */}
        {related.length > 0 && (
          <div className="mt-20">
            <h2 className="font-serif text-2xl text-brown mb-8">You might also like</h2>
            <div className="grid grid-cols-2 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
              {related.map((p) => (
                <ProductCard key={p.id} product={p} />
              ))}
            </div>
          </div>
        )}
      </div>
    </main>
  )
}

function ImageGallery({ product }: { product: Product }) {
  const [activeImg, setActiveImg] = useState(0)

  return (
    <div className="flex flex-col gap-4">
      {/* Main image */}
      <div className="rounded-3xl overflow-hidden aspect-square bg-card border border-border">
        <img
          src={product.images[activeImg] ?? product.image}
          alt={product.name}
          className="w-full h-full object-cover transition-opacity duration-300"
        />
      </div>
      {/* Thumbnails */}
      <div className="flex gap-3">
        {product.images.map((img, i) => (
          <button
            key={i}
            onClick={() => setActiveImg(i)}
            className={`w-20 h-20 rounded-xl overflow-hidden border-2 transition-colors flex-shrink-0 ${
              activeImg === i ? 'border-sage' : 'border-border hover:border-brown-light'
            }`}
          >
            <img src={img} alt="" className="w-full h-full object-cover" />
          </button>
        ))}
      </div>
    </div>
  )
}

function ProductInfo({ product, onAddToCart }: {
  product: Product
  onAddToCart: (color: string, qty: number) => void
}) {
  const [selectedColor, setSelectedColor] = useState(product.colors[0])
  const [quantity, setQuantity] = useState(1)
  const [openAccordion, setOpenAccordion] = useState<string | null>('details')

  const accordions = [
    { key: 'details', label: 'Details', content: product.details },
    { key: 'materials', label: 'Materials', content: product.materials },
    { key: 'care', label: 'Care Guide', content: product.careGuide },
    { key: 'shipping', label: 'Shipping', content: product.shippingInfo },
  ]

  function handleAddToCart() {
    onAddToCart(selectedColor, quantity)
  }

  return (
    <div className="flex flex-col gap-6 py-2">
      {/* Category + Badges */}
      <div className="flex items-center gap-2">
        <Link
          to={`/shop?category=${product.category}`}
          className="text-xs font-sans font-medium text-sage uppercase tracking-widest hover:underline"
        >
          {product.categoryLabel}
        </Link>
        {product.isNew && (
          <span className="bg-blush text-white text-[10px] font-sans font-semibold px-2.5 py-0.5 rounded-full uppercase tracking-wide">
            New
          </span>
        )}
        {product.isBestseller && (
          <span className="bg-sage text-white text-[10px] font-sans font-semibold px-2.5 py-0.5 rounded-full uppercase tracking-wide">
            Bestseller
          </span>
        )}
      </div>

      <div>
        <h1 className="font-serif text-3xl sm:text-4xl text-brown leading-snug mb-3">
          {product.name}
        </h1>

        {/* Rating */}
        <div className="flex items-center gap-2">
          <StarRating rating={product.rating} />
          <span className="text-sm font-sans text-brown-light">
            {product.rating.toFixed(1)} ({product.reviewCount} reviews)
          </span>
        </div>
      </div>

      {/* Price */}
      <div className="text-2xl font-sans font-semibold text-brown">
        ${product.price.toFixed(2)}
      </div>

      {/* Description */}
      <p className="font-sans text-sm text-brown-light leading-relaxed">
        {product.description}
      </p>

      {/* Color selector */}
      {product.colors.length > 1 && (
        <div>
          <p className="font-sans text-xs font-medium text-brown uppercase tracking-widest mb-3">
            Colour
          </p>
          <div className="flex gap-3">
            {product.colors.map((color) => (
              <button
                key={color}
                onClick={() => setSelectedColor(color)}
                className={`w-8 h-8 rounded-full border-2 transition-all ${
                  selectedColor === color
                    ? 'border-brown scale-110 shadow-md'
                    : 'border-border hover:border-brown-light'
                }`}
                style={{ backgroundColor: color }}
                aria-label={`Select colour ${color}`}
              />
            ))}
          </div>
        </div>
      )}

      {/* Quantity stepper */}
      <div>
        <p className="font-sans text-xs font-medium text-brown uppercase tracking-widest mb-3">Quantity</p>
        <div className="flex items-center border border-border rounded-xl overflow-hidden w-fit">
          <button
            onClick={() => setQuantity((q) => Math.max(1, q - 1))}
            className="px-4 py-3 text-brown-light hover:text-brown hover:bg-cream transition-colors text-base"
          >
            −
          </button>
          <span className="px-5 py-3 text-sm font-sans text-brown border-x border-border min-w-[3rem] text-center">
            {quantity}
          </span>
          <button
            onClick={() => setQuantity((q) => q + 1)}
            className="px-4 py-3 text-brown-light hover:text-brown hover:bg-cream transition-colors text-base"
          >
            +
          </button>
        </div>
      </div>

      {/* CTA buttons */}
      <div className="flex flex-col gap-2.5">
        <button
          onClick={handleAddToCart}
          className="w-full bg-sage hover:bg-sage-dark active:scale-[0.99] transition-all text-white font-sans font-medium text-sm py-3.5 rounded-xl"
        >
          Add to Cart
        </button>
        <button className="w-full bg-transparent border border-border hover:border-brown/40 text-brown font-sans font-medium text-sm py-3.5 rounded-xl transition-colors">
          Buy it now
        </button>
      </div>

      {/* Wishlist */}
      <button className="flex items-center justify-center gap-1.5 text-xs font-sans text-brown-light hover:text-blush transition-colors w-full">
        <HeartIcon /> Add to wishlist
      </button>

      {/* Trust badges */}
      <div className="grid grid-cols-3 gap-3 py-4 border-y border-border">
        {[
          { icon: <HeartIcon />, label: 'Handmade', sub: 'with love' },
          { icon: <CloudBadgeIcon />, label: 'Soft &', sub: 'Gentle' },
          { icon: <FlowerBadgeIcon />, label: 'Small', sub: 'Batch' },
        ].map((b) => (
          <div key={b.label} className="flex flex-col items-center gap-1.5 text-center">
            <span className="text-sage">{b.icon}</span>
            <span className="text-[11px] font-sans text-brown-light leading-tight">{b.label}<br />{b.sub}</span>
          </div>
        ))}
      </div>

      {/* Accordion */}
      <div className="border-t border-border pt-4 space-y-0">
        {accordions.map((acc) => (
          <div key={acc.key} className="border-b border-border">
            <button
              onClick={() => setOpenAccordion(openAccordion === acc.key ? null : acc.key)}
              className="w-full flex items-center justify-between py-4 text-left"
            >
              <span className="font-sans font-medium text-sm text-brown">{acc.label}</span>
              <span className={`text-brown-light transition-transform duration-200 ${openAccordion === acc.key ? 'rotate-180' : ''}`}>
                <ChevronIcon />
              </span>
            </button>
            {openAccordion === acc.key && (
              <div className="pb-4 text-sm font-sans text-brown-light leading-relaxed animate-fade-in">
                {acc.content}
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  )
}

function ChevronIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
      <polyline points="6 9 12 15 18 9" />
    </svg>
  )
}
function HeartIcon() {
  return (
    <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
    </svg>
  )
}
function CloudBadgeIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
      <path d="M18 10h-1.26A8 8 0 1 0 9 20h9a5 5 0 0 0 0-10z" />
    </svg>
  )
}
function FlowerBadgeIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="12" cy="12" r="3"/>
      <path d="M12 2a3 3 0 0 1 3 3 3 3 0 0 1-3 3 3 3 0 0 1-3-3 3 3 0 0 1 3-3zM12 16a3 3 0 0 1 3 3 3 3 0 0 1-3 3 3 3 0 0 1-3-3 3 3 0 0 1 3-3zM2 12a3 3 0 0 1 3-3 3 3 0 0 1 3 3 3 3 0 0 1-3 3 3 3 0 0 1-3-3zM16 12a3 3 0 0 1 3-3 3 3 0 0 1 3 3 3 3 0 0 1-3 3 3 3 0 0 1-3-3z"/>
    </svg>
  )
}
