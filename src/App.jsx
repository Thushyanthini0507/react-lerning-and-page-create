import { Route, Routes } from 'react-router-dom'
import './App.css'
import Footer from './Component/Footer'
import Header from './Component/Heater'
import About from './Pages/About'
import Contact from './Pages/Contact'
import Home from './Pages/Home'

function App() {

  return (
    <>
      <Header />
      <div className="main">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/contact" element={<Contact />} />
        </Routes>
      </div>
      <Footer />
    </>
  );
}
export default App
