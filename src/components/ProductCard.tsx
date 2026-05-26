import { Link } from 'react-router-dom'
import { useCart } from '../context/CartContext'
import type { Product } from '../types'

interface ProductCardProps {
  product: Product
}

export default function ProductCard({ product }: ProductCardProps) {
  const { addToCart } = useCart()

  function handleAddToCart(e: React.MouseEvent) {
    e.preventDefault()
    e.stopPropagation()
    addToCart(product, product.colors[0])
  }

  return (
    <Link
      to={`/product/${product.id}`}
      className="group flex flex-col overflow-hidden"
    >
      {/* Image */}
      <div className="relative aspect-[.78] overflow-hidden rounded-lg bg-[#F5ECE4]">
        <img
          src={product.image}
          alt={product.name}
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
          loading="lazy"
        />
        {/* New badge only */}
        {product.isNew && (
          <span className="absolute left-3 top-3 rounded bg-card px-2 py-1 font-sans text-[10px] font-medium text-brown">
            New
          </span>
        )}
        {/* Quick add on hover */}
        <div className="absolute inset-x-3 bottom-3 translate-y-1 opacity-0 transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100">
          <button
            onClick={handleAddToCart}
            className="w-full rounded-lg bg-card/95 py-2.5 font-sans text-xs font-medium text-brown shadow-sm transition-colors hover:bg-card"
          >
            Add to Cart
          </button>
        </div>
      </div>

      {/* Info */}
      <div className="flex flex-col gap-1.5 pt-4">
        <h3 className="font-sans text-[12px] font-medium leading-snug text-brown transition-colors group-hover:text-sage">
          {product.name}
        </h3>
        <span className="font-sans text-[12px] text-brown">${product.price.toFixed(2)}</span>
      </div>
    </Link>
  )
}

export function StarRating({ rating }: { rating: number }) {
  return (
    <div className="flex items-center gap-0.5">
      {[1, 2, 3, 4, 5].map((star) => (
        <svg
          key={star}
          width="10"
          height="10"
          viewBox="0 0 24 24"
          fill={star <= Math.round(rating) ? '#D9AD62' : 'none'}
          stroke="#D9AD62"
          strokeWidth="2"
        >
          <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
        </svg>
      ))}
    </div>
  )
}
