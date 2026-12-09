import Header from './components/Header';
import Hero from './components/Hero';
import Credentials from './components/Credentials';
import About from './components/About';
import Treatments from './components/Treatments';
import Approach from './components/Approach';
import WhyChoose from './components/WhyChoose';
import Appointment from './components/Appointment';
import Timings from './components/Timings';
import GoogleProfile from './components/GoogleProfile';
import Faq from './components/Faq';
import Contact from './components/Contact';
import Footer from './components/Footer';
import MobileActionBar from './components/MobileActionBar';

export default function App() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <Credentials />
        <About />
        <Treatments />
        <Approach />
        <WhyChoose />
        <Appointment />
        <Timings />
        <GoogleProfile />
        <Faq />
        <Contact />
      </main>
      <Footer />
      <MobileActionBar />
    </>
  );
}
