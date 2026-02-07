import Navbar from './components/Navbar/Navbar';
import Hero from './components/Hero/Hero';
import TrustBar from './components/TrustBar/TrustBar';
import Stats from './components/Stats/Stats';
import Services from './components/Services/Services';
import Projects from './components/Projects/Projects';
import Staff from './components/Staff/Staff';
import Compliance from './components/Compliance/Compliance';
import Footer from './components/Footer/Footer';
import './styles/global.css';

function App() {
  return (
    <div className="app">
      <Navbar />
      <Hero />
      <TrustBar />
      <Stats />
      <Services />
      <Projects />
      <Staff />
      <Compliance />
      <Footer />
    </div>
  );
}

export default App;
