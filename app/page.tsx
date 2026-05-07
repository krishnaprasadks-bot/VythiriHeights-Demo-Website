import { Navbar } from '@/components/Navbar';
import { Hero } from '@/components/Hero';
import { About } from '@/components/About';
import { Rooms } from '@/components/Rooms';
import { Amenities } from '@/components/Amenities';
import { Experiences } from '@/components/Experiences';
import { Gallery } from '@/components/Gallery';
import { Testimonials } from '@/components/Testimonials';
import { Dining } from '@/components/Dining';
import { NearbyAttractions } from '@/components/NearbyAttractions';
import { BookingCTA } from '@/components/BookingCTA';
import { ContactLocation } from '@/components/ContactLocation';
import { FAQ } from '@/components/FAQ';
import { Footer } from '@/components/Footer';
import { FloatingWhatsApp } from '@/components/FloatingWhatsApp';
import { ScrollProgress } from '@/components/ScrollProgress';

export default function Home() {
  return (
    <main className="min-h-screen">
      <ScrollProgress />
      <Navbar />
      <Hero />
      <About />
      <Rooms />
      <Amenities />
      <Experiences />
      <Gallery />
      <Testimonials />
      <Dining />
      <NearbyAttractions />
      <BookingCTA />
      <ContactLocation />
      <FAQ />
      <Footer />
      <FloatingWhatsApp />
    </main>
  );
}
