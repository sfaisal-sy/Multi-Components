// import logo from './logo.svg';
import "./App.css";
import Navbar from "./COMPONENTS/HEADER/Navbar";
import Herosection from "./COMPONENTS/HERO SECTION/Herosection";
import About from "./COMPONENTS/PAGES/About";
import Services from "./COMPONENTS/PAGES/Services";
import Footer from "./COMPONENTS/FOOTER/Footer";
function App() {
  return (
    <>
      <div className="App">
        <header className="App-header">
          <Navbar />
        </header>
      </div>

      <div className="hero">
        <Herosection />
      </div>

      <div className="about">
        <About />
        <Services />
      </div>

      <div className="footer">
        <Footer />
      </div>
      
    </>
  );
}

export default App;
