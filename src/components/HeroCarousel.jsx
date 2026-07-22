import { useEffect, useRef, useState } from 'react';

export default function HeroCarousel() {
  const splideRef = useRef(null);
  const [currentSlide, setCurrentSlide] = useState(1);
  const [totalSlides, setTotalSlides] = useState(4);

  useEffect(() => {
    let splide;
    const init = () => {
      if (window.Splide && document.querySelector('#image-slider')) {
        splide = new window.Splide('#image-slider', {
          type: 'fade',
          rewind: true,
          autoplay: true,
          interval: 3500,
          speed: 1000,
          pauseOnHover: false,
          pauseOnFocus: false,
          arrows: false,
          pagination: false,
          waitForTransition: false,
        }).mount();

        splideRef.current = splide;
        setTotalSlides(splide.length);
        setCurrentSlide(splide.index + 1);

        splide.on('moved', () => {
          setCurrentSlide(splide.index + 1);
        });
      }
    };

    init();

    return () => {
      if (splide) {
        try {
          splide.destroy();
        } catch {
          // ignore cleanup errors
        }
      }
    };
  }, []);

  const goPrev = () => splideRef.current?.go('<');
  const goNext = () => splideRef.current?.go('>');

  const pad = (n) => n.toString().padStart(2, '0');

  return (
    <div className="w-full px-7 py-7 md:px-10 md:py-8 lg:px-0">
      <div className="lg:w-[93%] lg:mx-auto">
        {/* Frame container wrapping ONLY the background image slider */}
        <div className="relative">
          {/* Corner framing lines (crop marks) placed outside the image bounds */}
          {/* Top Left */}
          <div className="absolute -top-[22px] left-0 w-[1px] h-[18px] bg-black pointer-events-none z-20" aria-hidden="true" />
          <div className="absolute top-0 -left-[22px] w-[18px] h-[1px] bg-black pointer-events-none z-20" aria-hidden="true" />

          {/* Top Right */}
          <div className="absolute -top-[22px] right-0 w-[1px] h-[18px] bg-black pointer-events-none z-20" aria-hidden="true" />
          <div className="absolute top-0 -right-[22px] w-[18px] h-[1px] bg-black pointer-events-none z-20" aria-hidden="true" />

          {/* Bottom Left */}
          <div className="absolute -bottom-[22px] left-0 w-[1px] h-[18px] bg-black pointer-events-none z-20" aria-hidden="true" />
          <div className="absolute bottom-0 -left-[22px] w-[18px] h-[1px] bg-black pointer-events-none z-20" aria-hidden="true" />

          {/* Bottom Right */}
          <div className="absolute -bottom-[22px] right-0 w-[1px] h-[18px] bg-black pointer-events-none z-20" aria-hidden="true" />
          <div className="absolute bottom-0 -right-[22px] w-[18px] h-[1px] bg-black pointer-events-none z-20" aria-hidden="true" />

          {/* Image Carousel Slider 1 */}
          <div id="image-slider" className="splide">
            <div className="splide__track">
              <ul className="splide__list">
                <li className="splide__slide min-h-100">
                  <img src="/images/bgImage1.webp" className="min-h-100 object-cover w-full" alt="" />
                </li>
                <li className="splide__slide min-h-100">
                  <img src="/images/bgImage2.png" className="min-h-100 object-cover w-full" alt="" />
                </li>
                <li className="splide__slide min-h-100">
                  <img src="/images/bgImage3.webp" className="min-h-100 object-cover w-full" alt="" />
                </li>
                <li className="splide__slide min-h-100">
                  <img src="/images/bgImage4.webp" className="min-h-100 object-cover w-full" alt="" />
                </li>
              </ul>
            </div>

            {/* Custom Navigation Controls - Bottom Left */}
            <div className="absolute bottom-6 left-6 flex items-center gap-1 z-10">
              {/* Previous Button */}
              <button
                id="carousel-prev"
                className="w-10 h-10 flex items-center justify-center transition-all duration-300 hover:scale-110"
                onClick={goPrev}
              >
                <svg xmlns="http://www.w3.org/2000/svg" width="28" height="28" fill="currentColor" className="text-white drop-shadow-lg" viewBox="0 0 16 16">
                  <path fillRule="evenodd" strokeWidth="0.5" stroke="currentColor" d="M11.354 1.646a.5.5 0 0 1 0 .708L5.707 8l5.647 5.646a.5.5 0 0 1-.708.708l-6-6a.5.5 0 0 1 0-.708l6-6a.5.5 0 0 1 .708 0z" />
                </svg>
              </button>

              {/* Slide Counter */}
              <div className="px-2">
                <span id="current-slide" className="text-lg font-bold text-white drop-shadow-lg">{pad(currentSlide)}</span>
                <span className="text-lg font-bold text-white drop-shadow-lg mx-1">/</span>
                <span id="total-slides" className="text-lg font-bold text-white drop-shadow-lg">{pad(totalSlides)}</span>
              </div>

              {/* Next Button */}
              <button
                id="carousel-next"
                className="w-10 h-10 flex items-center justify-center transition-all duration-300 hover:scale-110"
                onClick={goNext}
              >
                <svg xmlns="http://www.w3.org/2000/svg" width="28" height="28" fill="currentColor" className="text-white drop-shadow-lg" viewBox="0 0 16 16">
                  <path fillRule="evenodd" strokeWidth="0.5" stroke="currentColor" d="M4.646 1.646a.5.5 0 0 1 .708 0l6 6a.5.5 0 0 1 0 .708l-6 6a.5.5 0 0 1-.708-.708L10.293 8 4.646 2.354a.5.5 0 0 1 0-.708z" />
                </svg>
              </button>
            </div>
          </div>
        </div>

        <a
          href="#"
          className="flex gap-x-4 items-center justify-center border-2 border-white rounded-3xl w-32 ml-auto mr-2 lg:-translate-x-[53%] h-10 relative -top-20 z-20 hover:ring-[1px] hover:ring-white cursor-pointer transition-all duration-300 text-decoration-none"
        >
          <span className="inline text-white">SHOP</span>
          <svg xmlns="http://www.w3.org/2000/svg" width="21" height="21" fill="white" className="bi bi-arrow-right inline" viewBox="0 0 16 16">
            <path fillRule="evenodd" d="M1 8a.5.5 0 0 1 .5-.5h11.793l-3.147-3.146a.5.5 0 0 1 .708-.708l4 4a.5.5 0 0 1 0 .708l-4 4a.5.5 0 0 1-.708-.708L13.293 8.5H1.5A.5.5 0 0 1 1 8" />
          </svg>
        </a>
      </div>
    </div>
  );
}
