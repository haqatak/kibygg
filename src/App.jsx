import Header from './components/Header';
import Hero from './components/Hero';
import Projects from './components/Projects';
import Solutions from './components/Solutions';
import Benefits from './components/Benefits';
import Contact from './components/Contact';
import Footer from './components/Footer';
import { Particles } from './components/ui/shadcn-io/particles';

function App() {
  return (
    <div className="bg-background-dark text-white font-display relative">
      <Particles className="absolute inset-0 -z-10" />
      <Header />
      <Hero />
      <Solutions />
      <Benefits />
      <Projects />
      <div className="flex justify-center py-20">
        <Contact />
      </div>
      <Footer />
    </div>
  )
}

export default App
