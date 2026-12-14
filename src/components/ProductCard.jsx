import { Link } from 'react-router'

function ProductCard({ product }) {
  return (
    <article className="product-card">
      <img src={product.thumbnail} alt={product.title} loading="lazy" />
      <h3>{product.title}</h3>
      <p className="category">{product.category}</p>
      <p className="price">${product.price}</p>
      <Link to={`/products/${product.id}`}>Details</Link>
    </article>
  )
}

export default ProductCard
