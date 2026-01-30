import React, { useState, useEffect, useRef } from "react";
import { NavLink, Link, useLocation } from "react-router-dom";
import { Menu, X } from "lucide-react";

const MainHeader = () => {
  const location = useLocation();
  const [menuOpen, setMenuOpen] = useState(false);
  const [isDesktop, setIsDesktop] = useState(window.innerWidth >= 1200);
  const [highlightStyle, setHighlightStyle] = useState({});
  const navRefs = useRef([]);
  const navContainerRef = useRef(null);

  const navItems = [
    { to: "/", label: "Home" },
    { to: "/portfolio", label: "Portfolio" },
    { to: "/pathway", label: "Pathway" },
    { to: "/jobs", label: "Jobs" },
  ];

  const updateHighlight = () => {
    if (!isDesktop || !navContainerRef.current) return;
    const index = navItems.findIndex((item) => item.to === location.pathname);
    if (index === -1) return;

    const activeEl = navRefs.current[index];
    const parentRect = navContainerRef.current.getBoundingClientRect();
    const rect = activeEl.getBoundingClientRect();

    setHighlightStyle({
      width: `${rect.width}px`,
      transform: `translateX(${rect.left - parentRect.left}px)`,
    });
  };

  useEffect(() => {
    updateHighlight();
    const handleResize = () => {
      setIsDesktop(window.innerWidth >= 1200);
      updateHighlight();
    };
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, [location.pathname]);

  useEffect(() => {
    if (isDesktop) updateHighlight();
  }, [isDesktop]);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "auto";
    return () => (document.body.style.overflow = "auto");
  }, [menuOpen]);

  return (
    <header className="absolute top-0 left-0 w-full flex justify-center z-50 py-6 bg-transparent">
      <nav className="w-full flex items-center justify-between layout relative transition-all duration-300">

        {/* LEFT - Logo */}
        <div className="flex-1 flex items-center shrink-0">
          <div className="w-36 xl:w-40 2xl:w-42 h-auto">
            <img src="/skillCheckr..png" alt="SkillCheckr Logo" className="w-full h-full object-contain" />
          </div>
        </div>

        {/* CENTER - Desktop Navbar */}
        {isDesktop && (
          <div ref={navContainerRef} className="flex-1 w-max relative flex justify-center">
            <div
              className="relative w-full bg-white/90 backdrop-blur-md shadow-[0_0_35px_rgba(0,0,0,0.10)]
              rounded-xl overflow-hidden"
            >
              <div
                className="absolute top-0 left-0 h-full bg-[#0056D2] rounded-xl transition-all duration-300 ease-in-out z-0"
                style={highlightStyle}
              />
              <ul className="flex justify-around w-full h-full relative z-10">
                {navItems.map(({ to, label }, index) => (
                  <li key={to} className="flex-1 text-center py-4">
                    <NavLink
                      to={to}
                      ref={(el) => (navRefs.current[index] = el)}
                      className={({ isActive }) =>
                        `flex justify-center items-center h-full text-[1.05rem] xl:text-[1.1rem] font-medium font-jost ${
                          isActive ? "text-[#F4F6F8]" : "text-[#333333]"
                        }`
                      }
                    >
                      {label}
                    </NavLink>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        )}

        {/* RIGHT - Buttons */}
        {isDesktop ? (
          <div className="flex-1 flex items-center justify-end gap-6 xl:gap-5 ml-0">
            <Link
              to="/login"
              className="flex justify-center items-center px-6 py-2 bg-[#0056D2] rounded-xl text-white font-[Jost] text-[1.05rem] xl:text-[1.1rem]"
            >
              Login/Register
            </Link>

            <Link to="/employer" className="text-[#0056D2] font-[Jost] text-[1.05rem] xl:text-[1.1rem]">
              For Employer
            </Link>
          </div>
        ) : (
          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className="absolute right-6 text-[#0056D2] focus:outline-none z-50 transition-transform duration-200"
          >
            {menuOpen ? <X size={30} /> : <Menu size={30} />}
          </button>
        )}

        {/* MOBILE MENU */}
        {/* MOBILE MENU */}
<div
  className={`
    fixed inset-0 w-full min-h-screen bg-white
    flex flex-col justify-center items-center px-6 z-40 text-center

    transition-opacity duration-300 ease-out
    ${menuOpen ? "opacity-100 delay-100" : "opacity-0 pointer-events-none"}
    
    gap-6 sm:gap-7 md:gap-8
  `}
>
  {navItems.map(({ to, label }) => (
    <NavLink
      key={to}
      to={to}
      onClick={() => setMenuOpen(false)}
      className={({ isActive }) =>
        `
          font-[Jost] font-semibold
          ${isActive ? "text-[#0056D2]" : "text-[#333333]"}

          text-[1.45rem]
          sm:text-[1.7rem]
          md:text-[1.9rem]
        `
      }
    >
      {label}
    </NavLink>
  ))}

  {/* BUTTONS */}
  <div className="mt-4 flex flex-col items-center gap-3 sm:gap-4 md:gap-5">
    <Link
      to="/login"
      onClick={() => setMenuOpen(false)}
      className="
        w-full bg-[#0056D2] text-white font-[Jost] tracking-wide
        rounded-2xl shadow-md

        px-5 py-3.5 text-[1.25rem]
        sm:px-6 sm:py-4 sm:text-[1.35rem]
        md:px-7 md:py-4.5 md:text-[1.45rem]
      "
    >
      Login/Register
    </Link>

    <Link
      to="/employer"
      onClick={() => setMenuOpen(false)}
      className="
        text-[#0056D2] font-[Jost]

        text-[1.15rem]
        sm:text-[1.3rem]
        md:text-[1.4rem]
      "
    >
      For Employer
    </Link>
  </div>
</div>

      </nav>
    </header>
  );
};

export default MainHeader;
