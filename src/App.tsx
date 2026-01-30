import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Features from './components/Features';
import Testimonials from './components/Testimonials';
import FooterCTA from './components/FooterCTA';
import './App.css'; // Optional, can be removed if empty

function App() {
  return (
    <div className="app-container">
      <Navbar />
      <main>
        <Hero />
        <Features />
        <Testimonials />
      </main>
      <FooterCTA />
      {/* Background Star/Glow elements could go here if global */}
      <div className="background-decoration"></div>
    </div>
  );
}

export default App;
