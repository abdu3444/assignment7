import { NavLink } from 'react-router'
import { useAuth } from '../context/AuthContext.jsx'

// NavLink adds the "active" class to the link of the current page
function NavBar() {
  const { user, logOut } = useAuth()

  return (
    <nav className="navbar">
      <span className="brand">Mini Shop</span>
      <NavLink to="/" end>Home</NavLink>
      <NavLink to="/products">Products</NavLink>
      <NavLink to="/cart">Cart</NavLink>
      <span className="spacer" />
      {user ? (
        <>
          <span className="username">{user.username}</span>
          <button onClick={logOut}>Logout</button>
        </>
      ) : (
        <NavLink to="/login">Login</NavLink>
      )}
    </nav>
  )
}

export default NavBar
