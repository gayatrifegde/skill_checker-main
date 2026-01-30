// import React from "react";
import React, { useState, useEffect } from "react";

// ICON IMPORTS
import designerIcon from "../../assets/images/SetCareer/Group 80.svg";
import developerIcon from "../../assets/images/SetCareer/Group 81.svg";
import marketerIcon from "../../assets/images/SetCareer/Group 82.svg";
import arrowIcon from "../../assets/images/SuccessStories/arrow-left-01.png";

// JSON DATA
const pathways = [
  {
    id: 1,
    title: "Designer Pathway",
    icon: designerIcon,
    desc: (
    <>
      Gain skills in UI/UX design, build<br/> a compelling portfolio, and<br/> connect with industry leaders.
    </>
    ),
    steps: [
      "Portfolio Building",
      "Skill-Building",
      "Certification",
      "Networking & Job Opportunities",
    ],
    btn: "Explore Designer Pathway",
  },
  {
    id: 2,
    title: "Developer Pathway",
    icon: developerIcon,
    desc: (
      <>
         Sharpen Your Coding Skills, Gain<br/> Real-World Experience, And<br/> Discover Tech Job Opportunities.
      </>
    ),
    steps: [
      "Portfolio Creation",
      "Coding Challenges",
      "Certification",
      "Hackathons & Job Listings",
    ],
    btn: "Discover Developer Pathway",
  },
  {
    id: 3,
    title: "Marketer Pathway",
    icon: marketerIcon,
    desc:(
      <>
        Develop Your Digital Marketing <br/>Skills, Earn Certifications, And<br/> Advance In The Marketing Field.
       </>
    ),
    steps: [
      "Portfolio Development",
      "Skill Tests",
      "Certification",
      "Job Matches",
    ],
    btn: "Explore Marketer Pathway",
  },
  {
    id: 4,
    title: "Designer Pathway",
    icon: designerIcon,
    desc: (
    <>
      Gain skills in UI/UX design, build<br/> a compelling portfolio, and<br/> connect with industry leaders.
    </>
    ),
    steps: [
      "Portfolio Building",
      "Skill-Building",
      "Certification",
      "Networking & Job Opportunities",
    ],
    btn: "Explore Designer Pathway",
  },
  {
    id: 5,
    title: "Developer Pathway",
    icon: developerIcon,
    desc: (
      <>
         Sharpen Your Coding Skills, Gain<br/> Real-World Experience, And<br/> Discover Tech Job Opportunities.
      </>
    ),
    steps: [
      "Portfolio Creation",
      "Coding Challenges",
      "Certification",
      "Hackathons & Job Listings",
    ],
    btn: "Discover Developer Pathway",
  },
  {
    id: 6,
    title: "Marketer Pathway",
    icon: marketerIcon,
    desc:(
      <>
        Develop Your Digital Marketing <br/>Skills, Earn Certifications, And<br/> Advance In The Marketing Field.
       </>
    ),
    steps: [
      "Portfolio Development",
      "Skill Tests",
      "Certification",
      "Job Matches",
    ],
    btn: "Explore Marketer Pathway",
  },
];
const SetCareer = () => {
  const [showAll, setShowAll] = useState(false);
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const checkScreen = () => {
      setIsMobile(window.innerWidth < 640); // sm breakpoint पेक्षा कमी म्हणजे mobile
    };
    checkScreen();
    window.addEventListener("resize", checkScreen);
    return () => window.removeEventListener("resize", checkScreen);
  }, []);

  const visibleCards = isMobile
    ? pathways
    : showAll
    ? pathways
    : pathways.slice(0, 3);

  return (
    <section className="py-12 bg-white text-center">
      <div className="text-center px-4 pt-9">
        <h1 className=" sm:text-3xl md:text-4xl lg:text-7xl text-3xl font-semibold text-[#0056D2] mb-9">
          Set Your Career In Motion
        </h1>
        <h2 className=" text-[#333333] font-jost sm:text-lg md:text-xl lg:text-3xl mb-14 leading-6 sm:leading-7 md:leading-8 lg:leading-10">
          A Tailored Journey To Boost Skills, Gain <br />
          Certifications, And Open Doors.
        </h2>
      </div>
      {/* MOBILE SNAP SCROLL */}
      <div
        className="
        flex sm:grid 
          overflow-x-auto sm:overflow-visible 
          snap-x snap-mandatory sm:snap-none 
          gap-7 
          pb-6 mb-2
          layout grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 
          items-stretch
      "
      >
        {visibleCards.map((path) => (
          <div
            key={path.id}
            className="
              bg-white border border-gray-200 rounded-2xl p-6 md:p-8 lg:p-10
              shadow-[0_0_12px_rgba(0,0,0,0.1)] hover:shadow-[0_0_20px_rgba(0,0,0,0.15)] 
              transition-all duration-300 
              flex flex-col justify-between 
              shrink-0
              snap-center sm:snap-none 
              w-[85%] sm:w-auto
            "
          >
            {/* ICON + TITLE */}
            <div className="flex items-center gap-3 mb-3">
              <img src={path.icon} className="w-16 h-16 object-contain mb-3" />
              <h3 className="text-[1.65rem] font-semibold text-[#0056D2] mb-3  ">
                {path.title}
              </h3>
            </div>

            {/* DESCRIPTION */}
            <p className="text-[#333333] text-[1.3rem] leading-relaxed font-jost text-left mb-4">
              {path.desc}
            </p>

            {/* Steps */}
            <h4 className="font-semibold text-[#333333] text-[1.5rem] mt-2 text-left font-jost mb-3">
              Pathway Steps:-
            </h4>
            <ul className="text-[#333] text-[1.3rem] space-y-5 font-jost">
              {path.steps.map((step, i) => (
                <li key={i} className="flex gap-3">
                  <span>•</span> {step}
                </li>
              ))}
            </ul>
            <div className="flex justify-center mt-5">
              <button className="mt-4 w-fit border text-[#0056D2]  py-3 px-6 rounded-xl text-[1rem] hover:bg-[#1967d2] hover:text-white transition">
                {path.btn}
              </button>
            </div>
          </div>
        ))}
      </div>

      {!isMobile && (
        <div className="flex justify-end mt-8 pr-6">
          <button
            onClick={() => setShowAll(!showAll)}
            className="flex items-center font-semibold gap-1 mr-20 text-[#0056D2] text-[1.2rem] hover:underline cursor-pointer"
          >
            {showAll ? "See Less " : "See More "}
            <img
              src={arrowIcon}
              alt="arrow icon"
              className={`h-5 w-5 inline-block transition-transform duration-300 ${
                showAll ? "rotate-180" : ""
              }`}
            />
          </button>
        </div>
      )}
    </section>
  );
};

export default SetCareer;
