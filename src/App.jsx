import { useEffect } from 'react';
import Header from './components/Header';
import HeroCarousel from './components/HeroCarousel';
import MidPara from './components/MidPara';
import BestSellers from './components/BestSellers';
import OurProduction from './components/OurProduction';
import CanadianMadeFleece from './components/CanadianMadeFleece';
import Newsletter from './components/Newsletter';
import Footer from './components/Footer';

export default function App() {
  // Reveal on scroll animation
  useEffect(() => {
    const observerOptions = { threshold: 0.15 };
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('active');
          observer.unobserve(entry.target);
        }
      });
    }, observerOptions);

    const revealElements = document.querySelectorAll('.reveal');
    revealElements.forEach((el) => observer.observe(el));

    return () => observer.disconnect();
  }, []);

  // Terms radio toggle behaviour
  useEffect(() => {
    const termsRadios = document.querySelectorAll('.terms-radio');
    const handlers = [];

    termsRadios.forEach((radio) => {
      let previousState = false;

      const clickHandler = () => {
        if (previousState) {
          radio.checked = false;
          previousState = false;
          radio.classList.remove('scale-125');
        } else {
          previousState = true;
          radio.classList.add('scale-125');
          setTimeout(() => radio.classList.remove('scale-125'), 200);
        }
      };

      const changeHandler = () => {
        previousState = radio.checked;
      };

      radio.addEventListener('click', clickHandler);
      radio.addEventListener('change', changeHandler);
      handlers.push({ radio, clickHandler, changeHandler });
    });

    return () => {
      handlers.forEach(({ radio, clickHandler, changeHandler }) => {
        radio.removeEventListener('click', clickHandler);
        radio.removeEventListener('change', changeHandler);
      });
    };
  }, []);

  return (
    <>
      <Header />
      <div>
        <HeroCarousel />
      </div>
      <MidPara />
      <BestSellers />
      <OurProduction />
      <CanadianMadeFleece />
      <Newsletter />
      <Footer />
    </>
  );
}
