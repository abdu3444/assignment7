import { Link } from 'react-router'

function Home() {
  return (
    <section>
      <h1>Welcome to Mini Shop</h1>
      <p>Browse our catalogue, filter it and share the filtered view with a link.</p>
      <Link to="/products">See all products →</Link>
    </section>
  )
}

export default Home
