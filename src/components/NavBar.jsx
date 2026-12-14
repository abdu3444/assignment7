import { NavLink } from 'react-router'

// NavLink adds the "active" class to the link of the current page
function NavBar() {
  return (
    <nav className="navbar">
      <span className="brand">Mini Shop</span>
      <NavLink to="/" end>Home</NavLink>
      <NavLink to="/products">Products</NavLink>
      <NavLink to="/cart">Cart</NavLink>
    </nav>
  )
}

export default NavBar
