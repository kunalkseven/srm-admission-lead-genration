import Header from './components/Header';
import Hero from './components/Hero';
import Stats from './components/Stats';
import AboutSRM from './components/AboutSRM';
import Programs from './components/Programs';
import Admission2026 from './components/Admission2026';
import Scholarships from './components/Scholarships';
import Placements from './components/Placements';
import Benefits from './components/Benefits';
import Skills from './components/Skills';
import CareerSupport from './components/CareerSupport';
import FAQ from './components/FAQ';
import Footer from './components/Footer';

function App() {
  return (
    <div className="min-h-screen bg-white w-full overflow-x-hidden">
      <Header />
      <Hero />
      <Stats />
      <AboutSRM />
      <Programs />
      <Admission2026 />
      <Scholarships />
      <Placements />
      <Benefits />
      <Skills />
      <CareerSupport />
      <FAQ />
      <Footer />
    </div>
  );
}

export default App;
