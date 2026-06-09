import Preloader from '@/components/Preloader';
import CustomCursor from '@/components/CustomCursor';
import ScrollSpine from '@/components/ScrollSpine';
import Navbar from '@/components/Navbar';
import Hero from '@/components/Hero';
import OriginStory from '@/components/OriginStory';
import CareerJourney from '@/components/CareerJourney';
import SkillsGrid from '@/components/SkillsGrid';
import ByTheNumbers from '@/components/ByTheNumbers';
import FeaturedWork from '@/components/FeaturedWork';
import BeyondTheWork from '@/components/BeyondTheWork';
import Testimonials from '@/components/Testimonials';
import Connect from '@/components/Connect';
import Footer from '@/components/Footer';

export default function Home() {
  return (
    <main>
      <Preloader />
      <CustomCursor />
      <ScrollSpine />
      <Navbar />
      
      <Hero />
      <OriginStory />
      <CareerJourney />
      <SkillsGrid />
      <ByTheNumbers />
      <FeaturedWork />
      <BeyondTheWork />
      <Testimonials />
      <Connect />
      <Footer />
    </main>
  );
}
