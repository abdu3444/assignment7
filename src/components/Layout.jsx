import { Outlet } from 'react-router'
import NavBar from './NavBar.jsx'

// Shared layout: the matched child page is rendered by <Outlet />
function Layout() {
  return (
    <div className="app">
      <NavBar />
      <main className="content">
        <Outlet />
      </main>
      <footer className="footer">Mini Shop – CMP309 Assignment 7 – Abdurrahman Gözen</footer>
    </div>
  )
}

export default Layout
