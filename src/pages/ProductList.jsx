import { useSearchParams } from 'react-router'
import { fetchProducts } from '../api/productsApi.js'
import { useFetch } from '../hooks/useFetch.js'
import ProductCard from '../components/ProductCard.jsx'

function ProductList() {
  const { loading, error, data } = useFetch((signal) => fetchProducts(signal), [])
  const [searchParams, setSearchParams] = useSearchParams()

  // the filter values live in the URL: /products?category=beauty&q=mascara
  const q = searchParams.get('q') ?? ''
  const category = searchParams.get('category') ?? ''

  // change ONE parameter and keep the others
  function updateParam(name, value) {
    setSearchParams((prev) => {
      const next = new URLSearchParams(prev)
      if (value) next.set(name, value)
      else next.delete(name)
      return next
    }, { replace: true })
  }

  if (loading) return <p>Loading products...</p>
  if (error) return <p className="error">Could not load products: {error.message}</p>

  // derived during render: categories and filtered list are never stored in state
  const products = data ?? []
  const categories = [...new Set(products.map((p) => p.category))].sort()
  const query = q.trim().toLowerCase()
  const visible = products.filter(
    (p) =>
      (category === '' || p.category === category) &&
      (query === '' || p.title.toLowerCase().includes(query)),
  )

  return (
    <section>
      <h1>Products</h1>
      <div className="filters">
        <input
          type="search"
          placeholder="Search by title"
          value={q}
          onChange={(e) => updateParam('q', e.target.value)}
        />
        <select value={category} onChange={(e) => updateParam('category', e.target.value)}>
          <option value="">All categories</option>
          {categories.map((c) => (
            <option key={c} value={c}>{c}</option>
          ))}
        </select>
        <span>{visible.length} product(s)</span>
      </div>

      {visible.length === 0 ? (
        <p>No products match your filters.</p>
      ) : (
        <div className="product-grid">
          {visible.map((p) => (
            <ProductCard key={p.id} product={p} />
          ))}
        </div>
      )}
    </section>
  )
}

export default ProductList
