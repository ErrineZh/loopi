import { createContext, useContext, useState, useCallback } from 'react'
import type { ReactNode } from 'react'
import type { CartItem, Product } from '../types'

interface CartContextValue {
  items: CartItem[]
  isOpen: boolean
  openCart: () => void
  closeCart: () => void
  toggleCart: () => void
  addToCart: (product: Product, color: string, qty?: number) => void
  removeFromCart: (productId: string, color: string) => void
  updateQuantity: (productId: string, color: string, quantity: number) => void
  totalItems: number
  subtotal: number
}

const CartContext = createContext<CartContextValue | null>(null)

export function CartProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useState<CartItem[]>([])
  const [isOpen, setIsOpen] = useState(false)

  const openCart = useCallback(() => setIsOpen(true), [])
  const closeCart = useCallback(() => setIsOpen(false), [])
  const toggleCart = useCallback(() => setIsOpen((v) => !v), [])

  const addToCart = useCallback((product: Product, color: string, qty = 1) => {
    setItems((prev) => {
      const existing = prev.find((i) => i.product.id === product.id && i.selectedColor === color)
      if (existing) {
        return prev.map((i) =>
          i.product.id === product.id && i.selectedColor === color
            ? { ...i, quantity: i.quantity + qty }
            : i
        )
      }
      return [...prev, { product, quantity: qty, selectedColor: color }]
    })
    setIsOpen(true)
  }, [])

  const removeFromCart = useCallback((productId: string, color: string) => {
    setItems((prev) => prev.filter((i) => !(i.product.id === productId && i.selectedColor === color)))
  }, [])

  const updateQuantity = useCallback((productId: string, color: string, quantity: number) => {
    if (quantity <= 0) {
      setItems((prev) => prev.filter((i) => !(i.product.id === productId && i.selectedColor === color)))
    } else {
      setItems((prev) =>
        prev.map((i) =>
          i.product.id === productId && i.selectedColor === color ? { ...i, quantity } : i
        )
      )
    }
  }, [])

  const totalItems = items.reduce((sum, i) => sum + i.quantity, 0)
  const subtotal = items.reduce((sum, i) => sum + i.product.price * i.quantity, 0)

  return (
    <CartContext.Provider
      value={{ items, isOpen, openCart, closeCart, toggleCart, addToCart, removeFromCart, updateQuantity, totalItems, subtotal }}
    >
      {children}
    </CartContext.Provider>
  )
}

export function useCart() {
  const ctx = useContext(CartContext)
  if (!ctx) throw new Error('useCart must be used within CartProvider')
  return ctx
}
