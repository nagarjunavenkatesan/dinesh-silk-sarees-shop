import { useState, useEffect } from 'react'
import { useSearchParams } from 'react-router-dom'
import { Helmet } from 'react-helmet-async'
import { motion } from 'framer-motion'
import { FiFilter, FiGrid, FiList, FiX } from 'react-icons/fi'
import api from '../utils/api'
import ProductCard from '../components/ProductCard'

const sortOptions = [
  { value: 'newest', label: 'Newest First' },
  { value: 'price_low', label: 'Price: Low to High' },
  { value: 'price_high', label: 'Price: High to Low' },
  { value: 'rating', label: 'Top Rated' },
]

const categoryNames = {
  'kanchipuram-silk': 'Kanchipuram Silk Sarees',
  'bridal': 'Bridal Collection',
  'soft-silk': 'Soft Silk Sarees',
  'temple-border': 'Temple Border Sarees',
  'party-wear': 'Party Wear Sarees',
  'festival': 'Festival Collection',
}

export default function Products() {
  const [searchParams, setSearchParams] = useSearchParams()
  const [products, setProducts] = useState([])
  const [loading, setLoading] = useState(true)
  const [total, setTotal] = useState(0)
  const [page, setPage] = useState(1)
  const [pages, setPages] = useState(1)
  const [showFilters, setShowFilters] = useState(false)
  const [sort, setSort] = useState(searchParams.get('sort') || 'newest')
  const [priceRange, setPriceRange] = useState([0, 50000])

  const category = searchParams.get('category') || ''
  const search = searchParams.get('search') || ''
  const featured = searchParams.get('featured') || ''
  const best_seller = searchParams.get('best_seller') || ''
  const new_arrival = searchParams.get('new_arrival') || ''

  useEffect(() => {
    setLoading(true)
    const params = new URLSearchParams()
    if (category) params.set('category', category)
    if (search) params.set('search', search)
    if (featured) params.set('featured', featured)
    if (best_seller) params.set('best_seller', best_seller)
    if (new_arrival) params.set('new_arrival', new_arrival)
    params.set('sort', sort)
    params.set('page', page)
    params.set('min_price', priceRange[0])
    params.set('max_price', priceRange[1])
    api.get(`/products?${params.toString()}`).then(({ data }) => {
      setProducts(data.products); setTotal(data.total); setPages(data.pages); setLoading(false)
    }).catch(() => setLoading(false))
  }, [category, search, sort, page, featured, best_seller, new_arrival, priceRange])

  const clearFilters = () => {
    setSearchParams({})
    setSort('newest')
    setPriceRange([0, 50000])
    setPage(1)
  }

  return (
    <>
      <Helmet><title>{category ? categoryNames[category] : 'All Products'} | Dinesh Tex</title></Helmet>
      <div className="bg-maroon-900 py-16">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <h1 className="font-playfair text-gold-500 text-4xl mb-2">{category ? categoryNames[category] : search ? `Search: "${search}"` : 'All Collections'}</h1>
          <p className="font-poppins text-cream-100/50 text-sm">{total} products found</p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 py-8">
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-3">
            <button onClick={() => setShowFilters(!showFilters)} className="lg:hidden flex items-center gap-2 btn-outline text-xs py-2"><FiFilter size={14} /> Filters</button>
            {(category || search) && (
              <button onClick={clearFilters} className="flex items-center gap-1 text-sm text-maroon-900 hover:text-red-600 font-poppins"><FiX size={14} /> Clear filters</button>
            )}
          </div>
          <select value={sort} onChange={(e) => { setSort(e.target.value); setPage(1) }} className="input-field w-auto text-sm">
            {sortOptions.map((opt) => <option key={opt.value} value={opt.value}>{opt.label}</option>)}
          </select>
        </div>

        <div className="flex gap-8">
          <div className={`${showFilters ? 'block' : 'hidden'} lg:block w-full lg:w-64 flex-shrink-0`}>
            <div className="bg-white p-6 rounded-sm shadow-sm sticky top-24">
              <h3 className="font-playfair text-maroon-900 text-lg mb-4">Filters</h3>
              <div className="mb-6">
                <h4 className="font-poppins font-semibold text-sm text-gray-700 mb-3">Categories</h4>
                <div className="space-y-2">
                  <button onClick={() => { setSearchParams({}); setPage(1) }} className={`block text-sm font-poppins w-full text-left py-1 ${!category ? 'text-maroon-900 font-semibold' : 'text-gray-500 hover:text-maroon-900'}`}>All</button>
                  {Object.entries(categoryNames).map(([slug, name]) => (
                    <button key={slug} onClick={() => { setSearchParams({ category: slug }); setPage(1) }} className={`block text-sm font-poppins w-full text-left py-1 ${category === slug ? 'text-maroon-900 font-semibold' : 'text-gray-500 hover:text-maroon-900'}`}>{name}</button>
                  ))}
                </div>
              </div>
              <div>
                <h4 className="font-poppins font-semibold text-sm text-gray-700 mb-3">Price Range</h4>
                <div className="flex items-center gap-2">
                  <input type="number" value={priceRange[0]} onChange={(e) => setPriceRange([Number(e.target.value), priceRange[1]])} className="input-field text-xs py-2" placeholder="Min" />
                  <span className="text-gray-400">-</span>
                  <input type="number" value={priceRange[1]} onChange={(e) => setPriceRange([priceRange[0], Number(e.target.value)])} className="input-field text-xs py-2" placeholder="Max" />
                </div>
              </div>
            </div>
          </div>

          <div className="flex-1">
            {loading ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {[1, 2, 3, 4, 5, 6].map((i) => (
                  <div key={i} className="bg-white rounded-sm overflow-hidden shadow-md animate-pulse">
                    <div className="aspect-[3/4] bg-gray-200"></div>
                    <div className="p-4 space-y-3"><div className="h-3 bg-gray-200 rounded w-1/3"></div><div className="h-4 bg-gray-200 rounded w-2/3"></div></div>
                  </div>
                ))}
              </div>
            ) : products.length === 0 ? (
              <div className="text-center py-20"><p className="font-playfair text-2xl text-gray-300 mb-4">No products found</p><button onClick={clearFilters} className="btn-outline">Clear Filters</button></div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {products.map((product) => <ProductCard key={product.id} product={product} />)}
              </div>
            )}

            {pages > 1 && (
              <div className="flex items-center justify-center gap-2 mt-12">
                <button disabled={page === 1} onClick={() => setPage(page - 1)} className="px-4 py-2 text-sm font-poppins border border-gray-200 rounded-sm hover:bg-maroon-900 hover:text-white disabled:opacity-50 transition-colors">Prev</button>
                {Array.from({ length: pages }, (_, i) => i + 1).map((p) => (
                  <button key={p} onClick={() => setPage(p)} className={`w-10 h-10 text-sm font-poppins rounded-sm ${p === page ? 'bg-maroon-900 text-white' : 'border border-gray-200 hover:bg-maroon-900 hover:text-white transition-colors'}`}>{p}</button>
                ))}
                <button disabled={page === pages} onClick={() => setPage(page + 1)} className="px-4 py-2 text-sm font-poppins border border-gray-200 rounded-sm hover:bg-maroon-900 hover:text-white disabled:opacity-50 transition-colors">Next</button>
              </div>
            )}
          </div>
        </div>
      </div>
    </>
  )
}
