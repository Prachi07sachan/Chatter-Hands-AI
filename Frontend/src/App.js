import "./App.css";
import Navbar from "./Components/Navbar";
import Hero from "./Components/Hero";
import About from "./Components/About";
import Learning from "./Components/Learning";
import SignDetector from "./Components/SignDetector";
import Footer from "./Components/Footer";

function App() {
  return (
    <div className="app">
      <header>
        <h1>ChatterHands</h1>
        <p>Learn Sign Language with AI</p>
        <p>Empowering communication through technology</p>
      </header>
      <Navbar />
      <Hero />
      <About />
      <Learning />
      <SignDetector />
      <Footer />
    </div>
  );
}

export default App;
