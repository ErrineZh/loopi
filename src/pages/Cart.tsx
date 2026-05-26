import { Link } from 'react-router-dom'
import { useCart } from '../context/CartContext'

export default function Cart() {
  const { items, removeFromCart, updateQuantity, subtotal, totalItems } = useCart()

  const shipping = subtotal >= 60 ? 0 : 4.95
  const total = subtotal + shipping

  return (
    <main className="bg-cream min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        {/* Header */}
        <div className="mb-8">
          <h1 className="font-serif text-3xl sm:text-4xl text-brown">
            Your Cart
          </h1>
          <p className="font-sans text-sm text-brown-light mt-1">
            {totalItems === 0 ? 'Your cart is empty' : `${totalItems} item${totalItems !== 1 ? 's' : ''}`}
          </p>
        </div>

        {items.length === 0 ? (
          <EmptyCart />
        ) : (
          <div className="grid lg:grid-cols-3 gap-10 items-start">
            {/* Cart items */}
            <div className="lg:col-span-2 space-y-4">
              {items.map((item) => (
                <div
                  key={`${item.product.id}-${item.selectedColor}`}
                  className="bg-card rounded-2xl border border-border p-4 sm:p-5 flex gap-4 sm:gap-6"
                >
                  <Link to={`/product/${item.product.id}`}>
                    <img
                      src={item.product.image}
                      alt={item.product.name}
                      className="w-24 h-24 sm:w-28 sm:h-28 object-cover rounded-xl flex-shrink-0"
                    />
                  </Link>

                  <div className="flex-1 min-w-0 flex flex-col gap-2">
                    <div className="flex items-start justify-between gap-3">
                      <div>
                        <p className="text-[11px] font-sans text-brown-light uppercase tracking-widest mb-0.5">
                          {item.product.categoryLabel}
                        </p>
                        <Link
                          to={`/product/${item.product.id}`}
                          className="font-serif text-base text-brown hover:text-sage transition-colors leading-snug"
                        >
                          {item.product.name}
                        </Link>
                      </div>
                      <button
                        onClick={() => removeFromCart(item.product.id, item.selectedColor)}
                        className="text-brown-light hover:text-blush transition-colors flex-shrink-0 mt-0.5"
                        aria-label="Remove"
                      >
                        <TrashIcon />
                      </button>
                    </div>

                    {/* Color */}
                    <div className="flex items-center gap-1.5">
                      <span
                        className="w-3.5 h-3.5 rounded-full border border-border inline-block"
                        style={{ backgroundColor: item.selectedColor }}
                      />
                      <span className="text-xs text-brown-light font-sans">Selected colour</span>
                    </div>

                    <div className="flex items-center justify-between mt-auto">
                      {/* Qty stepper */}
                      <div className="flex items-center border border-border rounded-xl overflow-hidden">
                        <button
                          onClick={() => updateQuantity(item.product.id, item.selectedColor, item.quantity - 1)}
                          className="px-3 py-2 text-brown-light hover:text-brown hover:bg-cream transition-colors text-sm"
                        >
                          −
                        </button>
                        <span className="px-3 py-2 text-xs font-sans text-brown border-x border-border min-w-[2.5rem] text-center">
                          {item.quantity}
                        </span>
                        <button
                          onClick={() => updateQuantity(item.product.id, item.selectedColor, item.quantity + 1)}
                          className="px-3 py-2 text-brown-light hover:text-brown hover:bg-cream transition-colors text-sm"
                        >
                          +
                        </button>
                      </div>

                      <span className="font-sans font-semibold text-brown">
                        ${(item.product.price * item.quantity).toFixed(2)}
                      </span>
                    </div>
                  </div>
                </div>
              ))}

              {/* Coupon */}
              <div className="bg-card rounded-2xl border border-border p-5">
                <p className="font-sans text-xs font-medium text-brown uppercase tracking-widest mb-3">
                  Promo Code
                </p>
                <div className="flex gap-2">
                  <input
                    type="text"
                    placeholder="Enter code"
                    className="flex-1 bg-cream border border-border rounded-xl px-4 py-2.5 text-sm font-sans text-brown placeholder-brown-light focus:outline-none focus:ring-2 focus:ring-sage/40"
                  />
                  <button className="bg-sage hover:bg-sage-dark transition-colors text-white font-sans font-medium text-sm px-5 py-2.5 rounded-xl whitespace-nowrap">
                    Apply
                  </button>
                </div>
              </div>
            </div>

            {/* Order summary */}
            <div className="bg-card rounded-2xl border border-border p-6 space-y-4 sticky top-24">
              <h2 className="font-serif text-lg text-brown">Order Summary</h2>

              <div className="space-y-3 text-sm font-sans border-b border-border pb-4">
                <div className="flex justify-between text-brown-light">
                  <span>Subtotal ({totalItems} item{totalItems !== 1 ? 's' : ''})</span>
                  <span>${subtotal.toFixed(2)}</span>
                </div>
                <div className="flex justify-between text-brown-light">
                  <span>Shipping</span>
                  <span>{shipping === 0 ? <span className="text-sage">Free</span> : `$${shipping.toFixed(2)}`}</span>
                </div>
                {subtotal < 60 && (
                  <p className="text-[11px] text-brown-light bg-cream rounded-lg p-2.5">
                    Add ${(60 - subtotal).toFixed(2)} more for free shipping
                  </p>
                )}
              </div>

              <div className="flex justify-between font-sans font-semibold text-brown">
                <span>Total</span>
                <span>${total.toFixed(2)}</span>
              </div>

              <button className="w-full bg-sage hover:bg-sage-dark transition-colors text-white font-sans font-medium text-sm py-3.5 rounded-xl">
                Proceed to Checkout
              </button>

              <div className="text-center">
                <Link
                  to="/shop"
                  className="text-xs font-sans text-brown-light hover:text-brown transition-colors"
                >
                  Continue shopping
                </Link>
              </div>

              {/* Trust badges */}
              <div className="border-t border-border pt-4 grid grid-cols-3 gap-2 text-center">
                {['Secure Checkout', 'Free Returns', 'Handmade'].map((badge) => (
                  <div key={badge} className="text-[10px] font-sans text-brown-light leading-tight">
                    {badge}
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}
      </div>
    </main>
  )
}

function EmptyCart() {
  return (
    <div className="flex flex-col items-center justify-center py-20 gap-5 text-center">
      <div className="w-20 h-20 rounded-full bg-card border border-border flex items-center justify-center text-brown-light">
        <BagIcon />
      </div>
      <div>
        <p className="font-serif text-2xl text-brown mb-2">Your cart is empty</p>
        <p className="font-sans text-sm text-brown-light max-w-xs">
          Looks like you haven't added anything yet. Explore our handmade collection!
        </p>
      </div>
      <Link
        to="/shop"
        className="bg-sage hover:bg-sage-dark transition-colors text-white font-sans font-medium text-sm px-8 py-3.5 rounded-xl"
      >
        Start Shopping
      </Link>
    </div>
  )
}

function TrashIcon() {
  return (
    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <polyline points="3 6 5 6 21 6" /><path d="M19 6l-1 14H6L5 6" /><path d="M10 11v6M14 11v6" /><path d="M9 6V4h6v2" />
    </svg>
  )
}
function BagIcon() {
  return (
    <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round">
      <path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z" /><line x1="3" y1="6" x2="21" y2="6" /><path d="M16 10a4 4 0 0 1-8 0" />
    </svg>
  )
}
