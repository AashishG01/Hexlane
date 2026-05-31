import Hero from '../components/Hero';
import Services from '../components/Services';
import FeaturedWork from '../components/FeaturedWork';
import Process from '../components/Process';
import Testimonials from '../components/Testimonials';
import CallToAction from '../components/CallToAction';

const Home = () => {
  return (
    <>
      <Hero />
      <Services />
      <FeaturedWork />
      <Process />
      <Testimonials />
      <CallToAction />
    </>
  );
};

export default Home;
