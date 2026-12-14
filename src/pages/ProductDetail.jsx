import { Link, useNavigate, useParams } from 'react-router'
import { fetchProduct } from '../api/productsApi.js'
import { useFetch } from '../hooks/useFetch.js'
import { useCartStore } from '../store/cartStore.js'

function ProductDetail() {
  const { id } = useParams()            // always a STRING, e.g. "3"
  const navigate = useNavigate()
  const addItem = useCartStore((s) => s.addItem)   // select only the action
  // id is in the dependency list, so a new URL loads the new product
  const { loading, error, data: product } = useFetch((signal) => fetchProduct(id, signal), [id])

  const nextId = Number(id) + 1         // convert before doing arithmetic

  if (loading) return <p>Loading product...</p>

  if (error) {
    return (
      <section>
        <p className="error">
          {error.status === 404 ? `Product not found (id ${id}).` : `Error: ${error.message}`}
        </p>
        <button onClick={() => navigate('/products')}>← Back to products</button>
      </section>
    )
  }

  return (
    <section className="product-detail">
      <button onClick={() => navigate('/products')}>← Back to products</button>
      <div className="detail-body">
        <img src={product.thumbnail} alt={product.title} />
        <div>
          <h1>{product.title}</h1>
          <p className="category">{product.category}</p>
          <p>{product.description}</p>
          <p className="price">${product.price}</p>
          <button className="primary" onClick={() => addItem(product)}>Add to cart</button>
        </div>
      </div>
      <Link to={`/products/${nextId}`}>Next product →</Link>
    </section>
  )
}

export default ProductDetail
