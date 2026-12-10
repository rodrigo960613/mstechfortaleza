import { Sprite } from './components/Icon.jsx';
import Header from './components/Header.jsx';
import Hero from './components/Hero.jsx';
import Marquee from './components/Marquee.jsx';
import Presentation from './components/Presentation.jsx';
import Catalog from './components/Catalog.jsx';
import Repairs from './components/Repairs.jsx';
import Why from './components/Why.jsx';
import Clients from './components/Clients.jsx';
import Review from './components/Review.jsx';
import Faq from './components/Faq.jsx';
import Location from './components/Location.jsx';
import Footer from './components/Footer.jsx';
import Floating from './components/Floating.jsx';
import { useParallax } from './hooks/usePageEffects.js';

export default function App() {
  useParallax();
  return (
    <>
      <Sprite />
      <a className="skip" href="#catalogo">Ir para o catálogo</a>
      <Header />
      <main>
        <Hero />
        <Marquee />
        <Presentation />
        <Catalog />
        <Repairs />
        <Why />
        <Clients />
        <Review />
        <Faq />
        <Location />
      </main>
      <Footer />
      <Floating />
    </>
  );
}
