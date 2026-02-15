import React from 'react'
import { Routes, Route } from 'react-router-dom'
import Home from './Pages/Home.jsx'
import Courses from './Pages/Courses.jsx'
import About from './Pages/About.jsx'
import Contacts from './Pages/Contacts.jsx'
import Blogs from './Pages/Blogs.jsx'
import Header from './components/Header.jsx'
import Footer from './components/Footer.jsx'


function App() {
  return (
    <div>
      <Header />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/courses" element={<Courses />} />
        <Route path="/about" element={<About />} />
        <Route path="/contacts" element={<Contacts />} />
        <Route path="/blogs" element={<Blogs />} />
      </Routes> 
      <Footer />
    </div>
  )
}

export default App