export interface Product {
  id: string
  name: string
  price: number
  category: 'hair-clips' | 'scrunchies' | 'gift-sets' | 'accessories'
  categoryLabel: string
  image: string
  images: string[]
  description: string
  rating: number
  reviewCount: number
  colors: string[]
  isNew?: boolean
  isBestseller?: boolean
  materials: string
  careGuide: string
  details: string
  shippingInfo: string
}

export interface CartItem {
  product: Product
  quantity: number
  selectedColor: string
}

export interface Testimonial {
  id: string
  name: string
  location: string
  rating: number
  text: string
  avatar: string
}
