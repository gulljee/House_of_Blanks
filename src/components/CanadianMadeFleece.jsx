const SizeOverlay = () => (
  <div className="absolute bottom-4 left-1/2 -translate-x-1/2 w-[90%] bg-[#f4f4f4] rounded-full flex justify-between px-6 py-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300 z-20 shadow-md">
    {['XS', 'S', 'M', 'L', 'XL', 'XXL'].map(size => (
      <span key={size} className="text-xs font-medium text-[#5d5b5c] hover:text-black cursor-pointer">{size}</span>
    ))}
  </div>
);

const fleeceProducts = [
  {
    colors: ['bg-black', 'bg-[#31343e]', 'bg-[#adada8]', 'bg-white'],
  },
  {
    colors: ['bg-[#31343e]', 'bg-[#adada8]', 'bg-[#e4d4cc]', 'bg-white'],
  },
  {
    colors: ['bg-black', 'bg-[#31343e]', 'bg-[#e4d4cc]', 'bg-[#c5c5c4]'],
  },
  {
    colors: ['bg-black', 'bg-[#adada8]', 'bg-[#e4d4cc]', 'bg-white'],
  },
];

export default function CanadianMadeFleece() {
  return (
    <>
      <div id="section3" className="mt-20 p-4 pr-0 max-w-fit mx-auto lg:ml-9 reveal">
        <div className="flex">
          <h2 className="font-[500] text-2xl mb-4">CANADIAN MADE FLEECE<span className="inline-block w-7 h-[2px] bg-black ml-2 align-middle translate-y-[3px]" aria-hidden="true" /></h2>
          <p className="text-center cursor-pointer text-[0.8rem] border-2 border-black rounded-4xl w-30 pt-1 max-lg:hidden ml-auto mr-5 mb-4 hover:outline-[1px] hover:outline-black transition-none">
            View all
          </p>
        </div>

        <div className="flex overflow-auto whitespace-nowrap gap-x-3 no-scrollbar">
          {fleeceProducts.map((product, i) => (
            <figure key={i} className="group relative max-w-[70%] h-auto cursor-pointer">
              <div className="relative">
                <img src="/images/fleeceJersey.jpg" alt="" className="bg-gray-300" />
                <SizeOverlay />
              </div>
              <figcaption className="text-wrap">
                <p className="cursor-pointer hover:underline group-hover:underline hover:underline-offset-2 group-hover:underline-offset-2 w-65 text-[0.8rem] font-bold">
                  4007 QUARTER ZIP SWEATSHIRT
                </p>
                <p className="text-[0.75rem]">400 GSM FLEECE</p>
                <p className="flex gap-x-10 mt-4 text-gray-600"><span>$100</span></p>
                <div className="flex gap-x-2">
                  {product.colors.map((color, j) => (
                    <div key={j} className={`${color} h-4 w-4 mt-2`} />
                  ))}
                  <div className="text-3xl -translate-y-1">+</div>
                </div>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
      <p className="mt-10 text-center hover:underline cursor-pointer text-[0.8rem] border-2 border-black rounded-2xl mx-auto md:w-25 p-1 lg:hidden w-[90%]">
        View all
      </p>
    </>
  );
}
