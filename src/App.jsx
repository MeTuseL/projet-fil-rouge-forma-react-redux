import { Link, Route, Routes } from 'react-router-dom'
import './App.css'
import Home from './pages/Home/Home'
import Users from './pages/Users/Users'
import UserDetail from './pages/UserDetail/UserDetail'
import About from './pages/About/About'
import NotFoundPage from './pages/NotFoundPage/NotFoundPage'
import Contact from './pages/Contact/Contact'

function App() {

  return (
    <>
      <div>
        <nav>
          <Link to="/">Accueil</Link> |
          <Link to="/users">Gestion des utilisateurs</Link> |
          <Link to="/about">À propos</Link> |
          <Link to="/contact">Contact</Link>
        </nav>

        <br />

        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/users" element={<Users />} />
          <Route path="/user/:id" element={<UserDetail />} />
          <Route path="/about" element={<About />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="*" element={<NotFoundPage />} />
        </Routes>
      </div>
    </>
  )
}

export default App
