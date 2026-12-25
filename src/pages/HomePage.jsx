import Hero from '../components/Hero';
import WhyTrustUs from '../components/WhyTrustUs';
import About from '../components/About';
import Services from '../components/Services';
import WhyChooseUs from '../components/WhyChooseUs';
import Statistics from '../components/Statistics';
import CareProcess from '../components/CareProcess';
import Testimonials from '../components/Testimonials';
import Gallery from '../components/Gallery';
import FAQ from '../components/FAQ';
import BookAppointment from '../components/BookAppointment';
import Contact from '../components/Contact';
import CTA from '../components/CTA';

export default function HomePage() {
  return (
    <>
      <Hero />
      <WhyTrustUs />
      <About />
      <Services />
      <WhyChooseUs />
      <Statistics />
      <CareProcess />
      <Testimonials />
      <Gallery />
      <FAQ />
      <BookAppointment />
      <Contact />
      <CTA />
    </>
  );
}