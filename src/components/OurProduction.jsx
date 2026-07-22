import { useState } from 'react';

const slides = [
  {
    num: '1 / 3',
    img: '/images/knittingMill.webp',
    title: 'KNITTING MILL',
    text: 'Our parent company Roopa Knitting Mills has been manufacturing world class knit textiles for the last 30 years in Toronto, Canada. Our knowledge base and state of the art knitting machines allow us to create the highest quality fabrics for every product in our line.',
  },
  {
    num: '2 / 3',
    img: '/images/dyeHouse.webp',
    title: 'DYE HOUSE',
    text: 'Milling fabrics to the highest quality specifications is only the first part of our process. Our dye house is located a few meters from the mill and allows us the opportunity to be hands on with our products every step of the way.',
  },
  {
    num: '3 / 3',
    img: '/images/sewingFactory.webp',
    title: 'SEWING FACTORY',
    text: 'Located only 15 km from the mill, our sewing operation is where art and manufacturing connect with unparalleled construction techniques and an extreme attention to detail. Every product is carefully sewn to the highest quality specification and quality assured before shipping to you.',
  },
];

export default function OurProduction() {
  const [slideIndex, setSlideIndex] = useState(0);

  const plusSlides = (n) => {
    setSlideIndex((prev) => (prev + n + slides.length) % slides.length);
  };

  const current = slides[slideIndex];

  return (
    <div id="section2" className="mt-15 bg-[#dfd8ce] py-4 pt-12 reveal">
      <h2 className="font-[500] text-2xl ml-4 lg:ml-11 mb-4">OUR PRODUCTION<span className="inline-block w-7 h-[1px] bg-black ml-2 align-middle translate-y-[7px]" aria-hidden="true" /></h2>

      {/* Slideshow for mobile/tablet */}
      <div className="slideshow-container lg:hidden">
        <div className="mySlides fade" style={{ display: 'block' }}>
          <div className="numbertext">{current.num}</div>
          <img src={current.img} className="w-full h-100 object-cover" alt="" />
          <div className="p-3">
            <h3 className="font-semibold text-[#383433] uppercase">{current.title}</h3>
            <p className="text-[0.9rem] mt-4 leading-[1rem] text-[#817b77]">{current.text}</p>
          </div>
        </div>
        <a className="prev" onClick={() => plusSlides(-1)}>&#10094;</a>
        <a className="next" onClick={() => plusSlides(1)}>&#10095;</a>
      </div>

      {/* For laptop */}
      <div className="max-lg:hidden flex gap-x-4 px-[40px] min-[1100px]:gap-x-12 ml-2">
        {slides.map((slide) => (
          <div key={slide.title} className="w-[33%] h-auto">
            <img src={slide.img} className="w-full h-100 object-cover min-[1100px]:h-110" alt="" />
            <div className="p-3">
              <h3 className="font-semibold text-[#383433] uppercase">{slide.title}</h3>
              <p className="text-[0.9rem] mt-4 leading-[1rem] text-[#817b77]">{slide.text}</p>
            </div>
          </div>
        ))}
      </div>
      <br />
    </div>
  );
}
