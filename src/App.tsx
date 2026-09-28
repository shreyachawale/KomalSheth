import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Marquee from './components/Marquee';
import Hero from './sections/Hero';
import Highlights from './sections/Highlights';
import PullQuote from './sections/PullQuote';
import Capabilities from './sections/Capabilities';
import EmceePortfolio from './sections/EmceePortfolio';
import CreativeWorkshops from './sections/CreativeWorkshops';
import BusinessConsultant from './sections/BusinessConsultant';
import OnCamera from './sections/OnCamera';
import About from './sections/About';
import Testimonials from './sections/Testimonials';
import Contact from './sections/Contact';
import { trustedBrands } from './data/portfolio';

export default function App() {
  return (
    <div className="min-h-screen bg-ivory font-body">
      <Navbar />
      <main>
        <Hero />

        <div className="bg-ivory border-b border-ink-soft/10 py-6">
          <Marquee items={trustedBrands} variant="onIvory" speed={38} />
        </div>

        <Highlights />
        <PullQuote />
        <Capabilities />
        <EmceePortfolio />
        <CreativeWorkshops />
        <BusinessConsultant />
        <OnCamera />
        <About />
        <Testimonials />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}
