import './App.css'
import Footer from './Component/Footer'
import Header from './Component/Heater'
import About from './Pages/About'
import Contect from './Pages/Contect'
import Home from './Pages/Home'

function App() {

  return (
    <>
      <div className="main">
        <Header />
        <Home />
        <About />
        <Contect />
        <Footer />
      </div>
    </>
  );
}
export default App
