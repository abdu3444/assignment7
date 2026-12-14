import { Link } from 'react-router'
import { useCartStore, selectTotal } from '../store/cartStore.js'

function Cart() {
  const items = useCartStore((s) => s.items)          // existing reference
  const total = useCartStore(selectTotal)              // primitive
  const setQuantity = useCartStore((s) => s.setQuantity)
  const removeItem = useCartStore((s) => s.removeItem)
  const clear = useCartStore((s) => s.clear)

  if (items.length === 0) {
    return (
      <section>
        <h1>Your cart</h1>
        <p>Your cart is empty.</p>
        <Link to="/products">Go to the products →</Link>
      </section>
    )
  }

  return (
    <section>
      <h1>Your cart</h1>
      <table className="cart-table">
        <thead>
          <tr><th>Product</th><th>Price</th><th>Quantity</th><th>Subtotal</th><th /></tr>
        </thead>
        <tbody>
          {items.map((item) => (
            <tr key={item.id}>
              <td>{item.title}</td>
              <td>${item.price}</td>
              <td>
                <button onClick={() => setQuantity(item.id, item.quantity - 1)}>−</button>
                <span className="qty">{item.quantity}</span>
                <button onClick={() => setQuantity(item.id, item.quantity + 1)}>+</button>
              </td>
              <td>${(item.price * item.quantity).toFixed(2)}</td>
              <td><button onClick={() => removeItem(item.id)}>Remove</button></td>
            </tr>
          ))}
        </tbody>
      </table>
      <p className="total">Total: ${total.toFixed(2)}</p>
      <button onClick={clear}>Clear cart</button>
    </section>
  )
}

export default Cart
