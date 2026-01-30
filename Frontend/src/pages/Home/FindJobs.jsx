import React, { useEffect, useState } from "react";
import bajaj from "../../assets/images/FindJobs/bajaj.png";
import infosys from "../../assets/images/FindJobs/infosys.png";
import tcs from "../../assets/images/FindJobs/tcs.png";
import capgemini from "../../assets/images/FindJobs/capgemini.png";
import chart from "../../assets/logos/FindJobs/chart-line-icon.png";
import laptop from "../../assets/logos/FindJobs/laptop-icon.png";
import cloud from "../../assets/logos/FindJobs/cloud-icon.png";
import pen from "../../assets/logos/FindJobs/pen-tool-icon.png";
import arrow from "../../assets/logos/FindJobs/arrow-left-icon.png";

const FindJobs = () => {
  const jobs = [
    {
      company: "Bajaj Finserv",
      role: "Financial Analyst",
      description:
        "Analyze Financial Data, Create Reports, And Provide Insights To Support Decision-Making In Lending And Investment Portfolios.",
      logo: bajaj,
      icon: chart,
    },
    {
      company: "Infosys",
      role: "Full Stack Developer",
      description:
        "Build And Maintain Both Front-End And Back-End Web Applications, Ensuring Smooth Integration And Performance.",
      logo: infosys,
      icon: laptop,
    },
    {
      company: "TATA Consultancy Services",
      role: "Cloud Solutions Architect",
      description:
        "Design Cloud Infrastructure And Solutions To Meet Business Objectives, Focusing On Scalability And Security.",
      logo: tcs,
      icon: cloud,
    },
    {
      company: "Capgemini",
      role: "UI/UX Designer",
      description:
        "Create Visually Appealing And Intuitive User Interfaces To Improve User Experiences And Engagement.",
      logo: capgemini,
      icon: pen,
    },
    {
      company: "TATA Consultancy Services",
      role: "Cloud Solutions Architect",
      description:
        "Design Cloud Infrastructure And Solutions To Meet Business Objectives, Focusing On Scalability And Security.",
      logo: tcs,
      icon: cloud,
    },
    {
      company: "Capgemini",
      role: "UI/UX Designer",
      description:
        "Create Visually Appealing And Intuitive User Interfaces To Improve User Experiences And Engagement.",
      logo: capgemini,
      icon: pen,
    },
  ];

  const [visibleCount, setVisibleCount] = useState(4);
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const handleResize = () =>
      setIsMobile(window.innerWidth < 768);
    handleResize();
    window.addEventListener("resize", handleResize);
    return () =>
      window.removeEventListener("resize", handleResize);
  }, []);

  const handleToggle = () => {
    setVisibleCount((prev) => (prev === 4 ? 6 : 4));
  };

  const displayedJobs = isMobile
    ? jobs
    : jobs.slice(0, visibleCount);

  return (
    <section className="w-full flex flex-col items-center">
      {/* Heading */}
      <header className="mt-10 mb-10">
        <h2 className="text-center text-[#0056D2] text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-semibold my-10">
          Find Jobs Tailored To Your Profile
        </h2>
      </header>

      {/* Cards */}
      <div className="layout">
        <ul className="flex md:grid grid-cols-1 md:grid-cols-2 gap-6 overflow-x-auto md:overflow-visible snap-x snap-mandatory scroll-smooth w-full pb-8">
          {displayedJobs.map((job, index) => (
            <li
              key={index}
              className="shrink-0 w-[85%] md:w-full snap-center flex flex-col rounded-2xl shadow-xl transition-all duration-300 bg-white min-h-88 p-8 md:p-10 lg:p-12 mr-4 md:mr-0">
              <article>
                {/* Logo + Button */}
                <header className="flex justify-between items-start gap-2 sm:gap-3 md:gap-4 mb-6">
                  <img
                    src={job.logo}
                    alt={job.company}
                    className="h-7 sm:h-9 md:h-12 lg:h-14 max-w-[30%] sm:max-w-[40%] md:max-w-none w-auto object-contain"
                  />
                  <button className="bg-[#0056D2] text-white rounded-lg text-[10px] sm:text-xs md:text-sm lg:text-base font-medium hover:bg-blue-700 transition-colors py-1.5 px-2.5 sm:py-2 sm:px-4 md:py-2.5 md:px-6 lg:py-3 lg:px-8 whitespace-nowrap shrink-0">
                    Apply Now
                  </button>
                </header>

                {/* Company */}
                <h3 className="text-[#222222] text-2xl md:text-3xl font-normal mb-2">
                  {job.company}
                </h3>

                {/* Role */}
                <p className="text-[#898989] text-base md:text-lg mt-6">
                  {job.role}
                </p>

                {/* Description at bottom */}
                <div className="flex items-start gap-3 mt-6">
                  <img
                    src={job.icon}
                    alt="icon"
                    className="h-5 w-5 shrink-0 mt-1 object-contain"
                  />
                  <p className="text-[#333333] text-lg md:text-xl leading-relaxed">
                    {job.description}
                  </p>
                </div>
              </article>
            </li>
          ))}
        </ul>

        {/* See More / See Less */}
        <nav className="hidden md:flex justify-end w-full mt-6">
          <button
            onClick={handleToggle}
            className="flex items-center gap-2 text-[#0056D2] text-xl md:text-2xl hover:underline cursor-pointer"
            aria-expanded={visibleCount === 6}
            aria-label={visibleCount === 4 ? "Show more jobs" : "Show fewer jobs"}>
            <span>
              {visibleCount === 4 ? "See More" : "See Less"}
            </span>
            <img
              src={arrow}
              alt=""
              className={`w-6 h-6 transition-transform duration-300 ${
                visibleCount === 4 ? "rotate-0" : "rotate-180"
              }`}
            />
          </button>
        </nav>
      </div>
    </section>
  );
};

export default FindJobs;