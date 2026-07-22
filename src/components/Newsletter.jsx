import { useRef } from 'react';

function NewsletterForm({ className = '', inputClass = '', btnClass = '', labelClass = '', termsLinkClass = '', noteClass = '' }) {
  const radioRef = useRef(null);

  const handleRadioClick = (e) => {
    const radio = e.currentTarget;
    if (radio._previousState) {
      radio.checked = false;
      radio._previousState = false;
      radio.classList.remove('scale-125');
    } else {
      radio._previousState = true;
      radio.classList.add('scale-125');
      setTimeout(() => radio.classList.remove('scale-125'), 200);
    }
  };

  return (
    <form action="" className={className}>
      <input
        type="email"
        placeholder="Enter your email"
        className={`outline-none border border-t-0 border-r-0 border-l-0 placeholderFont pb-2 ${inputClass}`}
      />
      <button className={`text-[0.75rem] cursor-pointer mt-3 text-[#817b77] ${btnClass}`}>Subscribe</button>
      <br />
      <div className="ml-7 mt-6">
        <label className={`text-[0.75rem] text-[#817b77] whitespace-normal font-normal ${labelClass}`}>
          <input
            type="radio"
            ref={radioRef}
            className="-translate-x-2 terms-radio transition-transform duration-200 ease-in-out"
            onClick={handleRadioClick}
          />
          I have read and accept the{' '}
          <a href="#" className={`underline ${termsLinkClass || 'text-black'}`}>terms and conditions</a>.
        </label>
      </div>
      {noteClass !== 'hidden' && (
        <p className={`text-[0.75rem] text-[#817b77] mx-4 mt-4 lg:w-[75%] xl:w-[65%] font-normal ${noteClass}`}>
          By subscribing you agree to with our Privacy Policy and provide consent to receive updates from our company.
        </p>
      )}
    </form>
  );
}

export default function Newsletter() {
  return (
    <div id="section4" className="w-full pt-20 bg-[#dfd8ce] mt-8 font-semibold reveal">
      <div className="flex items-center gap-x-12 md:-mt-12">
        <form action="" className="xl:ml-14">
          <p className="max-md:text-center text-3xl md:text-2xl md:mx-5 lg:w-[50%] font-normal">SUBSCRIBE TO OUR NEWSLETTER</p>
          <input
            type="email"
            placeholder="Enter your email"
            className="outline-none border border-t-0 border-r-0 border-l-0 border-b-black w-[90%] lg:w-[75%] xl:w-[65%] max-md:mx-auto md:ml-5 block mt-5 placeholderFont pb-2"
          />
          <button className="text-[0.75rem] cursor-pointer mx-5 mt-3 text-[#817b77]">Subscribe</button>
          <br />
          <div className="ml-7 mt-6">
            <label className="text-[0.75rem] text-[#817b77] whitespace-normal font-normal">
              <input type="radio" className="-translate-x-2 terms-radio transition-transform duration-200 ease-in-out" />
              I have read and accept the <a href="#" className="text-black underline">terms and conditions</a>.
            </label>
          </div>
          <p className="text-[0.75rem] text-[#817b77] mx-4 mt-4 lg:w-[75%] xl:w-[65%] font-normal">
            By subscribing you agree to with our Privacy Policy and provide consent to receive updates from our company.
          </p>
        </form>
        <img
          src="/images/subscribeFormImage.jpg"
          alt=""
          className="object-cover w-[50%] lg:w-[40%] h-auto mr-8 lg:mr-12 max-md:hidden xl:mr-24"
        />
      </div>

      {/* Image with Shade portion */}
      <div id="section5" className="mt-15 relative h-70 md:h-90 lg:h-120">
        <div className="bg-[#7c664e] h-full w-full absolute opacity-50" />
        <img src="/images/ourFabricsBgImage.webp" alt="" className="w-full h-full object-cover" />
        <div className="absolute bottom-[50%] translate-y-[50%] mx-7 lg:mx-10">
          <h2 className="text-2xl text-white font-normal">OUR FABRICS<span className="inline-block w-7 h-[2px] bg-white ml-2 align-middle translate-y-[3px]" aria-hidden="true" /></h2>
          <p className="text-[0.85rem] text-[#d6d0ce] mt-3 font-normal md:w-[80%] lg:w-[65%] leading-3.5">
            All of our garments are manufactured in Toronto, Canada. We are uniquely able to mill and dye our own fabrics to the highest quality specifications required for each garment in the collection.
          </p>
        </div>
      </div>
    </div>
  );
}
