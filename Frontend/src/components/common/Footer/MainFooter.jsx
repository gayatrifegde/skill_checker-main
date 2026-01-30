

import React from "react";
import { NavLink } from "react-router-dom";
import MailIcon from "../../../assets/images/Icons/Footer/mail-01.svg";
import CallIcon from "../../../assets/images/Icons/Footer/call.svg";
import LocationIcon from "../../../assets/images/Icons/Footer/location-01.svg";
import LinkedinIcon from "../../../assets/images/Icons/Footer/linkedin-02.svg";
import FacebookIcon from "../../../assets/images/Icons/Footer/facebook-01.svg";
import InstagramIcon from "../../../assets/images/Icons/Footer/instagram.svg";
import YoutubeIcon from "../../../assets/images/Icons/Footer/youtube.svg";

const MainFooter = () => {
  return (
    <footer className=" py-10 md:py-16 text-black">
      <div className="layout mx-auto">
        {/* Branding + Primary Nav */}
        <section className="flex flex-col items-start text-left md:items-start md:text-left mb-6 md:mb-12">
          {/* LOGO */}
          <div className="w-[150px] h-[55px]">
            <img
              src="/skillCheckr..png"
              alt="SkillCheckr Logo"
              className="w-full h-full object-contain"
            />
          </div>

          <nav className="mt-6 md:mt-[30px] w-full flex flex-col sm:flex-row items-start md:items-start justify-start md:justify-start gap-y-2 sm:gap-y-0 sm:gap-x-6 md:gap-x-14 lg:gap-x-[5rem] font-medium text-[#1967d2] font-['Jost'] text-left md:text-left">
            <NavLink
              to="/"
              className="whitespace-nowrap text-xl sm:text-[1.35rem] md:text-[1.9rem] hover:underline"
              aria-current="page">
              Home
            </NavLink>

            <NavLink
              to="/portfolio"
              className="whitespace-nowrap text-xl sm:text-[1.35rem] md:text-[1.9rem] hover:underline">
              Portfolio
            </NavLink>

            <NavLink
              to="/pathway"
              className="whitespace-nowrap text-xl sm:text-[1.35rem] md:text-[1.9rem] hover:underline">
              Pathway
            </NavLink>

            <NavLink
              to="#"
              className="whitespace-nowrap text-xl sm:text-[1.35rem] md:text-[1.9rem] hover:underline">
              Learning
            </NavLink>

            <NavLink
              to="/jobs"
              className="whitespace-nowrap text-xl sm:text-[1.35rem] md:text-[1.9rem] hover:underline">
              Jobs
            </NavLink>
          </nav>
        </section>

        {/* Contact + Socials */}
        <section className="  flex flex-col md:flex-row justify-between items-start text-left md:text-left gap-8 mt-8 md:mt-[50px]">
          {/* Contact */}
          <article className="  w-full md:w-1/2 flex flex-col items-start md:items-start">
            <h2 className="mb-4 md:mb-5 text-[1.6rem] md:text-[2.1rem] font-['Jost'] font-medium text-[#333]">
              Contact Us On
            </h2>

            <ul className="space-y-3 md:space-y-4 text-gray-700 font-['Jost']">
              <li className="flex items-center justify-start md:justify-start gap-3 md:gap-4">
                {/* mobile smaller: w-3 h-3 ; md keeps w-6 h-6 */}
                <img
                  src={MailIcon}
                  alt="Email icon"
                  className="w-3 h-3 md:w-6 md:h-6"
                />
                <button
                  type="button"
                  onClick={() =>
                    (window.location.href =
                      "mailto:Support@Yourplatform.Com")
                  }
                  className="text-[1.05rem] md:text-[1.80rem] text-gray-800 hover:underline bg-transparent p-0"
                  aria-label="Send email to support">
                  support@yourplatform.com
                </button>
              </li>

              <li className="flex items-center justify-start md:justify-start gap-3 md:gap-4">
                {/* mobile smaller */}
                <img
                  src={CallIcon}
                  alt="Phone icon"
                  className="w-3 h-3 md:w-6 md:h-6"
                />
                <button
                  type="button"
                  onClick={() =>
                    (window.location.href =
                      "tel:+15551234567")
                  }
                  className="text-[1.05rem] md:text-[1.80rem] text-gray-800 hover:underline bg-transparent p-0"
                  aria-label="Call support">
                  +1 (555) 123-4567
                </button>
              </li>

              <li className="flex items-start justify-start gap-3 md:gap-4">
                {/* mobile smaller */}
                <img
                  src={LocationIcon}
                  alt="Location icon"
                  className="mt-1 w-3 h-3 md:w-6 md:h-6"
                />
                <span className="text-[1.05rem] md:text-[1.80rem] leading-relaxed text-gray-700">
                  123 Main St, Suite 400, City, Country
                </span>
              </li>
            </ul>
          </article>

          {/* Socials */}
          <aside className=" flex flex-col ">
            <h3 className="mb-4 md:mb-6 text-[1.4rem] md:text-[2.1rem] self-start font-jost font-medium text-[#333]">
              Follow Us On
            </h3>

            <div className="flex flex-wrap justify-start md:justify-start items-center gap-4 sm:gap-6 md:gap-8">
              <button
                type="button"
                aria-label="LinkedIn"
                onClick={() =>
                  window.open("#", "_blank", "noopener")
                }
                className="hover:scale-105 transition-transform duration-200 bg-transparent p-0">
                {/* mobile smaller: w-5 h-5 ; sm and up retain original sizes */}
                <img
                  src={LinkedinIcon}
                  alt="LinkedIn"
                  className="w-9 h-9 sm:w-[40px] sm:h-[40px] sm:md:w-[44px] sm:md:h-[44px]"
                />
              </button>

              <button
                type="button"
                aria-label="Facebook"
                onClick={() =>
                  window.open("#", "_blank", "noopener")
                }
                className="hover:scale-105 transition-transform duration-200 bg-transparent p-0">
                <img
                  src={FacebookIcon}
                  alt="Facebook"
                  className="w-9 h-9 sm:w-[40px] sm:h-[40px] sm:md:w-[44px] sm:md:h-[44px]"
                />
              </button>

              <button
                type="button"
                aria-label="Instagram"
                onClick={() =>
                  window.open("#", "_blank", "noopener")
                }
                className="hover:scale-105 transition-transform duration-200 bg-transparent p-0">
                <img
                  src={InstagramIcon}
                  alt="Instagram"
                  className="w-9 h-9 sm:w-[40px] sm:h-[40px] sm:md:w-[44px] sm:md:h-[44px]"
                />
              </button>

              <button
                type="button"
                aria-label="YouTube"
                onClick={() =>
                  window.open("#", "_blank", "noopener")
                }
                className="hover:scale-105 transition-transform duration-200 bg-transparent p-0">
                <img
                  src={YoutubeIcon}
                  alt="YouTube"
                  className="w-9 h-9 sm:w-[40px] sm:h-[40px] sm:md:w-[44px] sm:md:h-[44px]"
                />
              </button>
            </div>
          </aside>
        </section>

        {/* Copyright */}
        <div className="text-left text-gray-500 text-[0.95rem] sm:text-[1rem] md:text-[1.25rem] md:text-center mt-10 md:mt-14 font-['Jost']">
          © 2024 Your Platform Name. All Rights Reserved.
        </div>
      </div>
    </footer>
  );
};

export default MainFooter;