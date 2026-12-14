import { NavLink } from 'react-router'
import { useAuth } from '../context/AuthContext.jsx'
import { useCartStore, selectItemCount } from '../store/cartStore.js'

// NavLink adds the "active" class to the link of the current page
function NavBar({ theme, onToggleTheme }) {
  const { user, logOut } = useAuth()
  // a primitive: the NavBar re-renders only when the count changes
  const count = useCartStore(selectItemCount)

  return (
    <nav className="navbar">
      <span className="brand">Mini Shop</span>
      <NavLink to="/" end>Home</NavLink>
      <NavLink to="/products">Products</NavLink>
      <NavLink to="/cart">Cart ({count})</NavLink>
      <span className="spacer" />
      <button className="theme-toggle" onClick={onToggleTheme}>
        {theme === 'light' ? '🌙 Dark' : '☀️ Light'}
      </button>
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
