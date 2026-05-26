interface FeatureCardProps {
  icon: React.ReactNode
  title: string
  description: string
}

export default function FeatureCard({ icon, title, description }: FeatureCardProps) {
  return (
    <div className="flex flex-col items-center gap-3 px-4 py-7 text-center md:py-9">
      <div className="flex h-8 w-8 items-center justify-center text-brown-light">
        {icon}
      </div>
      <h3 className="font-sans text-[12px] font-semibold text-brown">{title}</h3>
      <p className="max-w-[135px] font-sans text-[11px] leading-[1.7] text-brown-light">{description}</p>
    </div>
  )
}
