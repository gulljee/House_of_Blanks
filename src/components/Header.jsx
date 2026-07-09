import { useEffect, useRef, useState } from 'react';

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const headerRef = useRef(null);
  const lastScrollTop = useRef(0);
  const scrollThreshold = 100;

  // Hide/show header on scroll
  useEffect(() => {
    const header = headerRef.current;
    const handleScroll = () => {
      const scrollTop = window.pageYOffset || document.documentElement.scrollTop;
      if (Math.abs(scrollTop - lastScrollTop.current) > 5) {
        if (scrollTop > lastScrollTop.current && scrollTop > scrollThreshold) {
          header.style.transform = 'translateY(-100%)';
        } else {
          header.style.transform = 'translateY(0)';
        }
        lastScrollTop.current = scrollTop;
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const openMenu = () => {
    setMenuOpen(true);
    document.body.style.overflow = 'hidden';
    document.body.style.backgroundColor = '#897a6f';
  };

  const closeMenu = () => {
    setMenuOpen(false);
    document.body.style.overflow = '';
    document.body.style.backgroundColor = 'rgb(242, 242, 242)';
  };

  return (
    <>
      <div
        id="main-header"
        ref={headerRef}
        className={`flex px-4 lg:px-10 justify-center items-center sticky top-0 z-1000 max-lg:py-3 lg:py-7 transition-transform duration-300 ${menuOpen ? 'bg-transparent text-white' : 'bg-[#f2f2f2]'}`}
      >
        {/* Hamburger Icon */}
        {!menuOpen && (
          <svg
            id="hamburger"
            className="w-4 h-4 mr-auto min-[990px]:hidden cursor-pointer"
            aria-hidden="true"
            focusable="false"
            viewBox="0 0 18 16"
            fill="currentColor"
            onClick={openMenu}
          >
            <g clipPath="url(#clip0_1107_7661)">
              <line y1="1.25" x2="18" y2="1.25" stroke="currentColor" strokeWidth="1.5" />
              <line y1="8.03125" x2="18" y2="8.03125" stroke="currentColor" strokeWidth="1.5" />
              <line y1="14.8125" x2="18" y2="14.8125" stroke="currentColor" strokeWidth="1.5" />
            </g>
          </svg>
        )}

        {/* Close Icon */}
        {menuOpen && (
          <svg
            id="header-close-icon"
            className="w-7 h-7 mr-auto min-[990px]:hidden cursor-pointer"
            xmlns="http://www.w3.org/2000/svg"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
            onClick={closeMenu}
          >
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1" d="M6 18L18 6M6 6l12 12" />
          </svg>
        )}

        {/* Responsive menu on large res, left portion */}
        <div className="flex gap-x-12 xl:gap-x-18 text-[0.8rem] mr-auto text-black max-[990px]:hidden">
          <a className="text-[#414242] hover:text-black cursor-pointer">Shop</a>
          <a className="text-[#414242] hover:text-black cursor-pointer">About</a>
          <a className="text-[#414242] hover:text-black cursor-pointer">Wholesale</a>
        </div>

        {/* Logo */}
        <a
          id="main-logo"
          href="#"
          className={`block font-bold text-[1.1rem] max-lg:translate-x-[10%] min-[320px]:translate-x-[4%] md:text-[1.7rem] font-sans transition-all duration-300 ${menuOpen ? 'text-white' : 'text-[#3d383b]'}`}
        >
          HOUSE OF BLANKS
        </a>

        {/* Responsive menu on large res, right portion */}
        <div className="flex gap-x-9 text-[0.8rem] lg:mr-3 ml-auto text-black max-[990px]:hidden">
          <a className="text-[#414242] hover:text-black cursor-pointer hover:underline hover:underline-offset-2">USD $</a>
          <a className="text-[#414242] hover:text-black cursor-pointer">Search</a>
          <a className="text-[#414242] hover:text-black cursor-pointer">Account</a>
          <a className="text-[#414242] hover:text-black cursor-pointer">Cart</a>
        </div>

        {/* Search Icon */}
        <svg id="search" className="icon-search w-5 h-5 ml-auto mr-2 sm:mr-10 min-[990px]:hidden" viewBox="0 0 20 20" fill="none">
          <g clipPath="url(#clip0_1107_8321)">
            <circle cx="7.83281" cy="7.31182" r="6.57692" transform="rotate(6.82425 7.83281 7.31182)" stroke="currentColor" strokeWidth="1.5" />
            <line x1="12.8387" y1="12.473" x2="19.4" y2="19.1461" stroke="currentColor" strokeWidth="1.5" />
          </g>
        </svg>

        {/* Cart Icon */}
        <svg className="w-11 h-11 min-[990px]:hidden" id="cart-empty" aria-hidden="true" focusable="false" viewBox="0 0 40 40" fill="#3d383b">
          <path
            d="M12.3984 26.6921L12.9977 16.6975H15.6946H16.3938H22.9862H23.6854H26.3823L26.9816 26.6921H12.3984ZM27.6808 15.2982H23.6854C23.6854 13.4992 22.1871 12 20.3892 12H18.9908C17.1929 12 15.6946 13.4992 15.6946 15.2982H11.6992L11 27.9914H28.38L27.6808 15.2982ZM18.9908 13.2993H20.2893C21.388 13.2993 22.287 14.1988 22.287 15.2982H16.9931C16.9931 14.1988 17.8921 13.2993 18.9908 13.2993Z"
            fill="currentColor"
          />
        </svg>
      </div>

      {/* Mobile Menu Overlay */}
      <div
        id="mobile-menu"
        className={`fixed top-0 left-0 bottom-0 right-0 min-[750px]:right-auto min-[750px]:w-[40%] z-[900] bg-[#4a3b32]/90 backdrop-blur-md flex flex-col p-6 pt-6 transition-all duration-500 font-[Antarctican_Mono] min-[990px]:hidden ${menuOpen ? 'menu-open' : 'hidden'}`}
      >
        <nav className="flex flex-col gap-y-8 text-white text-2xl font-normal ml-2 tracking-wide mt-20">
          <div className="flex justify-start gap-x-6 items-center cursor-pointer group">
            <a href="#" className="group-hover:text-gray-300">Featured</a>
            <span className="text-3xl font-thin">+</span>
          </div>
          <div className="flex justify-start gap-x-6 items-center cursor-pointer group">
            <a href="#" className="group-hover:text-gray-300">Categories</a>
            <span className="text-3xl font-thin">+</span>
          </div>
          <a href="#" className="hover:text-gray-300 cursor-pointer">About</a>
          <a href="#" className="hover:text-gray-300 cursor-pointer">Journal</a>
        </nav>
        <div className="mt-auto mb-8 border-t border-white/30 pt-6">
          <p className="text-white text-sm font-bold tracking-widest">USD $</p>
        </div>
      </div>
    </>
  );
}
