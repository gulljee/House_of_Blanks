export default function Footer() {
  return (
    <>
      {/* Mobile footer */}
      <div className="bg-white pt-6 md:hidden reveal">
        <div className="mx-4 pt-0 mt-0">
          <h2 className="font-sans font-semibold text-3xl text-[#231f20]">HOUSE OF BLANKS</h2>
          <p className="text-[0.85rem] mt-3 leading-4 text-[#5d5b5c]">
            House of Blanks is a factory brand produced by Roopa Knitting Mills, the makers of the world's highest quality knit fabrics and apparel.
          </p>
          <hr className="w-[90%] m-auto mt-9" />
        </div>
        <div className="mt-10">
          <p className="text-center text-[0.9rem] font-semibold">Join our newsletter to stay up to date on features and releases.</p>
          <form action="">
            <input
              type="email"
              placeholder="Enter your email"
              className="outline-none border border-t-0 border-r-0 border-l-0 border-b-[#cccccc] p-2 px-0 w-[85%] mx-auto block mt-5 placeholderFont"
            />
            <button className="text-[0.75rem] mx-7 mt-3 text-[#817b77] mb-4">Subscribe</button>
            <br />
            <div className="ml-8">
              <label className="text-[0.75rem] text-[#817b77] mt-6 whitespace-normal">
                <input type="radio" className="-translate-x-2 whitespace-normal terms-radio transition-transform duration-200 ease-in-out" />
                I have read and accept the{' '}
                <a href="#" className="text-black underline">terms and conditions</a>.
              </label>
            </div>
          </form>
        </div>
        <div className="ml-7 mt-10">
          <h2 className="underline font-semibold text-[0.83rem]">Social</h2>
          <p className="text-[0.83rem] mt-2">Instagram</p>
          <h2 className="underline font-semibold text-[0.83rem]">Information</h2>
          <p className="text-[0.83rem] mt-2 text-[#6d6b6c]">Size Guide</p>
          <p className="text-[0.83rem] mt-2 text-[#6d6b6c]">FAQ</p>
          <p className="text-[0.83rem] mt-2 text-[#6d6b6c]">Wholesale</p>
          <p className="text-[0.83rem] mt-2 text-[#6d6b6c]">Contact</p>
          <p className="text-[0.83rem] mt-2 text-[#6d6b6c]">Shipping &amp; Returns</p>
          <hr className="w-[90%] mt-9 mb-7" />
        </div>
        <p className="text-[0.83rem] mt-2 text-[#6d6b6c] underline underline-offset-3 ml-7">Terms of Service</p>
        <p className="ml-7 text-[0.83rem] mt-2 text-[#6d6b6c] underline underline-offset-3">Privacy Policy</p>
        <div className="capitalize text-[0.83rem] text-[#6d6b6c] text-center mt-9">
          &copy; 2025 house of blanks. all rights reserved
        </div>
      </div>

      {/* Desktop/tablet footer */}
      <div className="max-md:hidden pt-6 bg-white flex overflow-hidden reveal">
        <div className="pt-0 mt-0 w-[50%] xl:w-[25%] ml-7 xl:ml-20">
          <h2 className="font-sans font-semibold text-2xl text-[#231f20]">HOUSE OF BLANKS</h2>
          <p className="text-[0.85rem] mt-4 leading-4 text-[#5d5b5c]">
            House of Blanks is a factory brand produced by Roopa Knitting Mills, the makers of the world's highest quality knit fabrics and apparel.
          </p>
          <div className="mt-10">
            <h2 className="underline font-semibold text-[0.83rem]">Social</h2>
            <a href="#" className="hover:underline hover:underline-offset-2 hover:text-black text-[0.83rem] mt-2 text-[#6d6b6c]">Instagram</a>
          </div>
        </div>

        <div className="mx-auto px-10 mt-11">
          <h2 className="underline block font-semibold text-[0.83rem]">Information</h2>
          <a href="#" className="hover:underline hover:underline-offset-2 hover:text-black text-[0.83rem] block mt-4 text-[#6d6b6c]">Size Guide</a>
          <a href="#" className="hover:underline hover:underline-offset-2 hover:text-black text-[0.83rem] block mt-2 text-[#6d6b6c]">FAQ</a>
          <a href="#" className="hover:underline hover:underline-offset-2 hover:text-black text-[0.83rem] block mt-2 text-[#6d6b6c]">Wholesale</a>
          <a href="#" className="hover:underline hover:underline-offset-2 hover:text-black text-[0.83rem] block mt-2 text-[#6d6b6c]">Contact</a>
          <a href="#" className="hover:underline hover:underline-offset-2 hover:text-black text-[0.83rem] block mt-2 text-[#6d6b6c]">Shipping &amp; Returns</a>
        </div>

        <div className="mt-10 w-[40%] xl:w-[25%] mr-5 xl:mr-20">
          <p className="text-[0.97rem]">Join our newsletter to stay up to date on features and releases.</p>
          <form action="">
            <input
              type="email"
              placeholder="Enter your email"
              className="outline-none border border-t-0 border-r-0 border-l-0 border-b-black p-2 px-0 mt-5 placeholderFont pr-15"
            />
            <div className="mt-5 ml-2 leading-3">
              <label className="text-[0.75rem] text-[#817b77] mt-8 whitespace-normal">
                <input type="radio" className="-translate-x-2 whitespace-normal translate-y-2 terms-radio transition-transform duration-200 ease-in-out" />
                I have read and accept the{' '}
                <a href="#" className="text-black ml-3 underline underline-offset-2 block">terms and conditions</a>.
              </label>
            </div>
          </form>
        </div>
      </div>

      <div className="bg-white max-md:hidden py-5">
        <hr className="w-[90%] mx-auto" />
        <div className="capitalize text-[0.83rem] text-[#6d6b6c] ml-[5%] mt-9 flex">
          <p>&copy; 2025 house of blanks. all rights reserved</p>
          <div className="flex gap-x-8 ml-auto mr-[5%]">
            <a href="#" className="hover:text-black underline underline-offset-3">Terms of Service</a>
            <a href="#" className="hover:text-black underline underline-offset-3">Privacy Policy</a>
          </div>
        </div>
      </div>
    </>
  );
}
