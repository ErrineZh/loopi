import { useState, useMemo } from 'react'
import { useSearchParams } from 'react-router-dom'
import ProductCard from '../components/ProductCard'
import { products } from '../data/products'

type Category = 'all' | 'hair-clips' | 'scrunchies' | 'gift-sets' | 'accessories'
type SortOption = 'featured' | 'price-asc' | 'price-desc' | 'newest' | 'rating'

const categories: { value: Category; label: string }[] = [
  { value: 'all', label: 'All' },
  { value: 'hair-clips', label: 'Hair Clips' },
  { value: 'scrunchies', label: 'Scrunchies' },
  { value: 'gift-sets', label: 'Gift Sets' },
  { value: 'accessories', label: 'Accessories' },
]

const sortOptions: { value: SortOption; label: string }[] = [
  { value: 'featured', label: 'Featured' },
  { value: 'newest', label: 'New Arrivals' },
  { value: 'price-asc', label: 'Price: Low to High' },
  { value: 'price-desc', label: 'Price: High to Low' },
  { value: 'rating', label: 'Highest Rated' },
]

export default function Shop() {
  const [searchParams] = useSearchParams()
  const paramCategory = searchParams.get('category') as Category | null
  const paramSearch = searchParams.get('search')
  const paramNew = searchParams.get('new')

  const [activeCategory, setActiveCategory] = useState<Category>(
    paramCategory && categories.some((c) => c.value === paramCategory) ? paramCategory : 'all'
  )
  const [sort, setSort] = useState<SortOption>(paramNew ? 'newest' : 'featured')

  const filtered = useMemo(() => {
    let list = [...products]

    if (activeCategory !== 'all') {
      list = list.filter((p) => p.category === activeCategory)
    }

    if (paramSearch) {
      const q = paramSearch.toLowerCase()
      list = list.filter(
        (p) =>
          p.name.toLowerCase().includes(q) ||
          p.description.toLowerCase().includes(q) ||
          p.categoryLabel.toLowerCase().includes(q)
      )
    }

    switch (sort) {
      case 'price-asc':
        list.sort((a, b) => a.price - b.price)
        break
      case 'price-desc':
        list.sort((a, b) => b.price - a.price)
        break
      case 'newest':
        list.sort((a, b) => (b.isNew ? 1 : 0) - (a.isNew ? 1 : 0))
        break
      case 'rating':
        list.sort((a, b) => b.rating - a.rating)
        break
    }

    return list
  }, [activeCategory, sort, paramSearch])

  return (
    <main className="bg-cream min-h-screen">
      {/* Page header */}
      <div className="bg-card border-b border-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
          <span className="text-xs font-sans font-semibold text-sage uppercase tracking-widest block mb-2">
            Collections
          </span>
          <h1 className="font-serif text-3xl sm:text-4xl text-brown">
            {paramSearch ? `Search: "${paramSearch}"` : 'Shop All'}
          </h1>
          <p className="font-sans text-sm text-brown-light mt-2">
            {filtered.length} product{filtered.length !== 1 ? 's' : ''}
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Filters row */}
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-8">
          {/* Category pills */}
          <div className="flex gap-2 flex-wrap">
            {categories.map((cat) => (
              <button
                key={cat.value}
                onClick={() => setActiveCategory(cat.value)}
                className={`px-4 py-2 rounded-xl text-xs font-sans font-medium transition-colors border ${
                  activeCategory === cat.value
                    ? 'bg-sage text-white border-sage'
                    : 'bg-card text-brown border-border hover:border-sage hover:text-sage'
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>

          {/* Sort dropdown */}
          <div className="relative flex-shrink-0">
            <select
              value={sort}
              onChange={(e) => setSort(e.target.value as SortOption)}
              className="appearance-none bg-card border border-border text-brown text-xs font-sans font-medium pl-4 pr-8 py-2 rounded-xl focus:outline-none focus:ring-2 focus:ring-sage/40 cursor-pointer"
            >
              {sortOptions.map((opt) => (
                <option key={opt.value} value={opt.value}>
                  {opt.label}
                </option>
              ))}
            </select>
            <span className="pointer-events-none absolute right-2.5 top-1/2 -translate-y-1/2 text-brown-light">
              <ChevronDownIcon />
            </span>
          </div>
        </div>

        {/* Grid */}
        {filtered.length === 0 ? (
          <div className="text-center py-24">
            <p className="font-serif text-2xl text-brown mb-3">No products found</p>
            <p className="font-sans text-sm text-brown-light">Try a different category or search term.</p>
          </div>
        ) : (
          <div className="grid grid-cols-2 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 sm:gap-6">
            {filtered.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        )}
      </div>
    </main>
  )
}

function ChevronDownIcon() {
  return (
    <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round">
      <polyline points="6 9 12 15 18 9" />
    </svg>
  )
}
