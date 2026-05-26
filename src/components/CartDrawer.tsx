import { useEffect, useRef } from 'react'
import { Link } from 'react-router-dom'
import { useCart } from '../context/CartContext'

export default function CartDrawer() {
  const { items, isOpen, closeCart, removeFromCart, updateQuantity, subtotal, totalItems } = useCart()
  const drawerRef = useRef<HTMLDivElement>(null)

  // Close on Escape
  useEffect(() => {
    function onKey(e: KeyboardEvent) {
      if (e.key === 'Escape') closeCart()
    }
    document.addEventListener('keydown', onKey)
    return () => document.removeEventListener('keydown', onKey)
  }, [closeCart])

  // Prevent body scroll when open
  useEffect(() => {
    document.body.style.overflow = isOpen ? 'hidden' : ''
    return () => { document.body.style.overflow = '' }
  }, [isOpen])

  if (!isOpen) return null

  return (
    <>
      {/* Backdrop */}
      <div
        className="fixed inset-0 z-50 bg-brown/30 backdrop-blur-sm animate-fade-in"
        onClick={closeCart}
      />

      {/* Drawer */}
      <div
        ref={drawerRef}
        className="fixed top-0 right-0 z-50 h-full w-full max-w-md bg-card shadow-2xl flex flex-col animate-slide-in-right"
      >
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-5 border-b border-border">
          <div>
            <h2 className="font-serif text-xl text-brown">Your Cart</h2>
            <p className="text-xs text-brown-light font-sans mt-0.5">
              {totalItems === 0 ? 'Empty' : `${totalItems} item${totalItems !== 1 ? 's' : ''}`}
            </p>
          </div>
          <button
            onClick={closeCart}
            className="p-2 text-brown-light hover:text-brown transition-colors rounded-lg hover:bg-cream"
            aria-label="Close cart"
          >
            <CloseIcon />
          </button>
        </div>

        {/* Items */}
        <div className="flex-1 overflow-y-auto px-6 py-4 space-y-4">
          {items.length === 0 ? (
            <div className="flex flex-col items-center justify-center h-full gap-4 text-center">
              <div className="w-16 h-16 rounded-full bg-cream flex items-center justify-center text-brown-light">
                <BagIcon />
              </div>
              <p className="font-serif text-lg text-brown">Your bag is empty</p>
              <p className="text-sm text-brown-light font-sans">Add some handmade joy to get started.</p>
              <button
                onClick={closeCart}
                className="mt-2 text-sage font-sans font-medium text-sm underline underline-offset-2 hover:text-sage-dark transition-colors"
              >
                Continue shopping
              </button>
            </div>
          ) : (
            items.map((item) => (
              <div key={`${item.product.id}-${item.selectedColor}`} className="flex gap-4 bg-cream rounded-xl p-3">
                <Link to={`/product/${item.product.id}`} onClick={closeCart}>
                  <img
                    src={item.product.image}
                    alt={item.product.name}
                    className="w-20 h-20 object-cover rounded-lg flex-shrink-0"
                  />
                </Link>
                <div className="flex-1 min-w-0 flex flex-col gap-1">
                  <div className="flex items-start justify-between gap-2">
                    <Link
                      to={`/product/${item.product.id}`}
                      onClick={closeCart}
                      className="font-serif text-sm text-brown hover:text-sage transition-colors leading-snug"
                    >
                      {item.product.name}
                    </Link>
                    <button
                      onClick={() => removeFromCart(item.product.id, item.selectedColor)}
                      className="text-brown-light hover:text-blush transition-colors flex-shrink-0 mt-0.5"
                      aria-label="Remove item"
                    >
                      <TrashIcon />
                    </button>
                  </div>
                  {/* Color swatch */}
                  <div className="flex items-center gap-1.5">
                    <span
                      className="w-3.5 h-3.5 rounded-full border border-border inline-block"
                      style={{ backgroundColor: item.selectedColor }}
                    />
                    <span className="text-xs text-brown-light font-sans">Selected colour</span>
                  </div>
                  <div className="flex items-center justify-between mt-auto pt-1">
                    {/* Qty stepper */}
                    <div className="flex items-center gap-0 border border-border rounded-lg overflow-hidden">
                      <button
                        onClick={() => updateQuantity(item.product.id, item.selectedColor, item.quantity - 1)}
                        className="px-2.5 py-1 text-brown-light hover:text-brown hover:bg-cream transition-colors text-sm"
                      >
                        −
                      </button>
                      <span className="px-3 py-1 text-xs font-sans text-brown border-x border-border">
                        {item.quantity}
                      </span>
                      <button
                        onClick={() => updateQuantity(item.product.id, item.selectedColor, item.quantity + 1)}
                        className="px-2.5 py-1 text-brown-light hover:text-brown hover:bg-cream transition-colors text-sm"
                      >
                        +
                      </button>
                    </div>
                    <span className="font-sans font-semibold text-sm text-brown">
                      ${(item.product.price * item.quantity).toFixed(2)}
                    </span>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>

        {/* Footer */}
        {items.length > 0 && (
          <div className="border-t border-border px-6 py-5 space-y-4 bg-card">
            <div className="flex items-center justify-between">
              <span className="font-sans text-sm text-brown-light">Subtotal</span>
              <span className="font-sans font-semibold text-brown">${subtotal.toFixed(2)}</span>
            </div>
            {subtotal < 60 && (
              <p className="text-xs text-brown-light font-sans text-center bg-cream rounded-lg py-2 px-3">
                Add ${(60 - subtotal).toFixed(2)} more for free shipping ✦
              </p>
            )}
            {subtotal >= 60 && (
              <p className="text-xs text-sage font-sans text-center bg-sage/10 rounded-lg py-2 px-3">
                ✓ You qualify for free shipping!
              </p>
            )}
            <Link
              to="/cart"
              onClick={closeCart}
              className="block w-full bg-sage hover:bg-sage-dark transition-colors text-white font-sans font-medium text-sm text-center py-3 rounded-xl"
            >
              View Cart & Checkout
            </Link>
            <button
              onClick={closeCart}
              className="block w-full text-center text-sm font-sans text-brown-light hover:text-brown transition-colors"
            >
              Continue Shopping
            </button>
          </div>
        )}
      </div>
    </>
  )
}

function CloseIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round">
      <line x1="18" y1="6" x2="6" y2="18" /><line x1="6" y1="6" x2="18" y2="18" />
    </svg>
  )
}
function BagIcon() {
  return (
    <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z" /><line x1="3" y1="6" x2="21" y2="6" /><path d="M16 10a4 4 0 0 1-8 0" />
    </svg>
  )
}
function TrashIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <polyline points="3 6 5 6 21 6" /><path d="M19 6l-1 14H6L5 6" /><path d="M10 11v6M14 11v6" /><path d="M9 6V4h6v2" />
    </svg>
  )
}
