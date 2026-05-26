import type { Testimonial } from '../types'
import { StarRating } from './ProductCard'

interface TestimonialCardProps {
  testimonial: Testimonial
}

export default function TestimonialCard({ testimonial }: TestimonialCardProps) {
  return (
    <div className="flex min-h-[188px] flex-col gap-6 rounded-lg border border-border bg-card/55 p-8">
      <StarRating rating={testimonial.rating} />
      <p className="flex-1 font-sans text-[12px] leading-[1.8] text-brown">
        "{testimonial.text}"
      </p>
      <p className="font-sans text-[12px] text-brown-light">
        - &nbsp;{testimonial.name}
      </p>
    </div>
  )
}
