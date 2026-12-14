import { Outlet } from 'react-router'
import NavBar from './NavBar.jsx'
import { useLocalStorage } from '../hooks/useLocalStorage.js'

// Shared layout: the matched child page is rendered by <Outlet />
function Layout() {
  const [theme, setTheme] = useLocalStorage('mini-shop-theme', 'light')
  const toggleTheme = () => setTheme((t) => (t === 'light' ? 'dark' : 'light'))

  return (
    <div className={`app theme-${theme}`}>
      <NavBar theme={theme} onToggleTheme={toggleTheme} />
      <main className="content">
        <Outlet />
      </main>
      <footer className="footer">Mini Shop – CMP309 Assignment 7 – Abdurrahman Gözen</footer>
    </div>
  )
}

export default Layout
