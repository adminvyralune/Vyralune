import Navbar from '../components/Navbar';
import Hero from '../components/Hero';
import DemoReels from '../components/DemoReels';
import Services from '../components/Services';
import WhoWeServe from '../components/WhoWeServe';
import Process from '../components/Process';
import Testimonials from '../components/Testimonials';
import LeadMagnet from '../components/LeadMagnet';
import About from '../components/About';
import Contact from '../components/Contact';
import Footer from '../components/Footer';
import '../index.css';

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <DemoReels />
        <Services />
        <WhoWeServe />
        <Process />
        <Testimonials />
        <LeadMagnet />
        <About />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
