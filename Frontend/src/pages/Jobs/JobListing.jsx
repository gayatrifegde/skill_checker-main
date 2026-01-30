import React, { useEffect, useState } from "react"; 
import ArrowImg from "../../assets/images/JobListing/arrow.svg";
import ClockImg from "../../assets/images/JobListing/clock.svg";
import IdeaImg from "../../assets/images/JobListing/idea.svg";
import LocationImg from "../../assets/images/JobListing/location.svg";
import WalletImg from "../../assets/images/JobListing/wallet.svg";
import ChecklistImg from "../../assets/images/JobListing/check-list.svg";
import AccentureImg from "../../assets/images/JobListing/Accenture.svg";
import IbmImg from "../../assets/images/JobListing/ibm.svg";
import AdobeImg from "../../assets/images/JobListing/Adobe.svg";

const JobListings = () => {
  const jobs = [
    {
      id: 1,
      logo: AdobeImg,
      company: "Adobe",
      title: "UI/UX Designer",
      description:
        "Create Innovative User Experiences For Adobe's Suite Of Creative Products. Collaborate With Cross-Functional Teams To Design User-Centric Features.",
      location: "San Francisco, CA",
      jobType: "Full-Time",
      experience: "3+ Years Experience",
      salary: "$85,000 - $100,000 / Year",
      tags: ["Figma", "Adobe XD"],
      icons: { location: LocationImg, clock: ClockImg, idea: IdeaImg, wallet: WalletImg, checklist: ChecklistImg },
    },
    {
      id: 2,
      logo: IbmImg,
      company: "IBM",
      title: "Data Scientist",
      description:
        "Analyze Large Datasets To Improve Product Performance And Uncover Insights For Future Development. Join Our Innovative Team Working On Cutting-Edge AI Projects.",
      location: "Austin, TX",
      jobType: "Full-Time",
      experience: "2 Years Experience",
      salary: "$100,000 - $120,000 / Year",
      tags: ["Python", "SQL"],
      icons: { location: LocationImg, clock: ClockImg, idea: IdeaImg, wallet: WalletImg, checklist: ChecklistImg },
    },
    {
      id: 3,
      logo: AdobeImg,
      company: "Adobe",
      title: "Full-Stack Developer",
      description:
        "Develop End-To-End Solutions For Global Clients, From Front-End Applications To Server-Side Functionality. Join A Dynamic Team Solving Complex Technical Problems.",
      location: "New York, NY",
      jobType: "Full-Time",
      experience: "3+ Years Experience",
      salary: "$95,000 - $110,000 / Year",
      tags: ["JavaScript", "React", "Node.js"],
      icons: { location: LocationImg, clock: ClockImg, idea: IdeaImg, wallet: WalletImg, checklist: ChecklistImg },
    },
    {
      id: 4,
      logo: AccentureImg,
      company: "Accenture",
      title: "Project Manager",
      description:
        "Lead Project Teams In Delivering Innovative Solutions For Our Clients. Oversee Timelines, Budgets, And Resources To Ensure Successful Outcomes.",
      location: "Boston, MA (Hybrid)",
      jobType: "Full-Time",
      experience: "5+ Years Experience",
      salary: "$90,000 - $105,000 / Year",
      tags: ["Communication Skills"],
      icons: { location: LocationImg, clock: ClockImg, idea: IdeaImg, wallet: WalletImg, checklist: ChecklistImg },
    },
    {
      id: 5,
      logo: AdobeImg,
      company: "Adobe",
      title: "Full-Stack Developer",
      description:
        "Create Innovative User Experiences For Adobe's Suite Of Creative Products. Collaborate With Cross-Functional Teams To Design User-Centric Features.",
      location: "New York, NY",
      jobType: "Full-Time",
      experience: "3+ Years Experience",
      salary: "$95,000 - $110,000 / Year",
      tags: ["JavaScript", "React", "Node.js"],
      icons: { location: LocationImg, clock: ClockImg, idea: IdeaImg, wallet: WalletImg, checklist: ChecklistImg },
    },
    {
      id: 6,
      logo: AccentureImg,
      company: "Accenture",
      title: "Project Manager",
      description:
        "Lead Project Teams In Delivering Innovative Solutions For Our Clients. Oversee Timelines, Budgets, And Resources To Ensure Successful Outcomes.",
      location: "Boston, MA (Hybrid)",
      jobType: "Full-Time",
      experience: "5+ Years Experience",
      salary: "$90,000 - $105,000 / Year",
      tags: ["Communication Skills"],
      icons: { location: LocationImg, clock: ClockImg, idea: IdeaImg, wallet: WalletImg, checklist: ChecklistImg },
    },
  ];

  const [visibleCount, setVisibleCount] = useState(4);
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const check = () => setIsMobile(window.innerWidth < 768);
    check();
    window.addEventListener("resize", check);
    return () => window.removeEventListener("resize", check);
  }, []);

  const displayedJobs = isMobile ? jobs : jobs.slice(0, visibleCount === 4 ? 4 : 6);

  return (
    <section className="w-full flex flex-col items-center bg-white py-12 lg:py-16">
      <div className="layout">
        <header className="mb-8 sm:mb-10 md:mb-12">
          <h2 className="text-center text-[#0056D2] text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-semibold">
            Featured Job Listings
          </h2>
        </header>

        <div className={`${isMobile ? "overflow-x-auto snap-x snap-mandatory no-scrollbar pb-6" : ""}`}>
          <div className={`${isMobile ? "flex gap-4" : "grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8"}`}>
            {displayedJobs.map((job) => (
              <article
                key={job.id}
                className={`${isMobile ? "snap-start shrink-0 w-10/12" : "w-full"}
                bg-white rounded-3xl shadow-lg border border-gray-100 flex flex-col`}
              >
                <div className="p-4 sm:p-5 md:p-6 flex flex-col h-full gap-3 sm:gap-4 md:gap-5">



{/*  */}
                  {/* Logo + Company */}
                  <header className="flex items-center gap-2 sm:gap-3">
                    <img src={job.logo} alt={`${job.company} logo`} className="h-8 w-8 sm:h-9 sm:w-9 md:h-10 md:w-10 object-contain" />
                    <h3 className="text-[#0056D2] font-semibold text-lg sm:text-xl md:text-2xl lg:text-3xl">{job.company}</h3>
                  </header>

                  {/* Title */}
                  <h4 className="text-lg sm:text-xl md:text-2xl lg:text-3xl font-semibold text-[#0056D2] pt-2 sm:pt-3 md:pt-4">{job.title}</h4>

                  {/* Description */}
                  <div className="flex gap-2 sm:gap-3 text-[#333333] leading-relaxed pt-1 sm:pt-2">
                    <img src={job.icons.idea} className="h-5 w-5 sm:h-6 sm:w-6 mt-1 shrink-0" alt="" />
                    <p className="text-sm sm:text-base md:text-lg lg:text-xl">{job.description}</p>
                  </div>

                  {/* Location */}
                  <div className="flex items-center gap-2 sm:gap-3 text-[#333333]">
                    <img src={job.icons.location} className="h-5 w-5 sm:h-6 sm:w-6 shrink-0" alt="" />
                    <span className="text-sm sm:text-base md:text-lg lg:text-xl">{job.location}</span>
                  </div>

                  {/* Job Type */}
                  <div className="flex items-center gap-2 sm:gap-3 text-[#333333]">
                    <img src={job.icons.clock} className="h-5 w-5 sm:h-6 sm:w-6 shrink-0" alt="" />
                    <span className="text-sm sm:text-base md:text-lg lg:text-xl">{job.jobType}</span>
                  </div>

                  {/* Experience + Tags */}
                  <div className="flex flex-wrap items-center gap-2 sm:gap-3">
                    <img src={job.icons.checklist} className="h-5 w-5 sm:h-6 sm:w-6 shrink-0" alt="" />

                    <span className="border border-gray-300 rounded-xl text-xs sm:text-sm md:text-base lg:text-lg text-[#333333] py-1.5 px-2.5 sm:py-2 sm:px-3 md:py-2 md:px-3.5">
                      {job.experience}
                    </span>

                    {job.tags.map((t, i) => (
                      <span
                        key={i}
                        className="border border-gray-300 rounded-xl text-xs sm:text-sm md:text-base lg:text-lg text-[#333333] py-1.5 px-2.5 sm:py-2 sm:px-3 md:py-2 md:px-3.5"
                      >
                        {t}
                      </span>
                    ))}
                  </div>

                  {/* Salary */}
                  <div className="flex items-center gap-2 sm:gap-3 text-[#333333]">
                    <img src={job.icons.wallet} className="h-5 w-5 sm:h-6 sm:w-6 shrink-0" alt="" />
                    <span className="text-sm sm:text-base md:text-lg lg:text-xl">{job.salary}</span>
                  </div>

                  {/* Apply Button */}
                  <div className="flex justify-start mt-auto mb-2">
                    <button className="bg-[#0056D2] text-white font-semibold rounded-xl text-sm sm:text-base md:text-lg lg:text-xl hover:bg-blue-700 transition py-2.5 px-6 sm:py-3 sm:px-7 md:py-4 md:px-8 mt-2 sm:mt-2.5 md:mt-3">
                      Apply Now
                    </button>
                  </div>

                </div>
              </article>
            ))}
          </div>
        </div>

        {!isMobile && (
          <nav className="flex justify-end mt-8 mb-6">
            <button
              onClick={() => setVisibleCount(visibleCount === 4 ? 6 : 4)}
              className="flex items-center gap-2 text-[#0056D2] text-xl md:text-2xl  cursor-pointer hover:underline"
              aria-expanded={visibleCount === 6}
              aria-label={visibleCount === 4 ? "Show more jobs" : "Show fewer jobs"}
            >
              <span>{visibleCount === 4 ? "See More" : "See Less"}</span>
              <img
                src={ArrowImg}
                className={`w-6 h-6 transition-transform duration-300 ${visibleCount === 4 ? "rotate-0" : "rotate-180"}`}
                alt=""
              />
            </button>
          </nav>
        )}

      </div>
    </section>
  );
};

export default JobListings;