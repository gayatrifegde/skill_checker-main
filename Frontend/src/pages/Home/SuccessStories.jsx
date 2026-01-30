import React, { useState, useEffect } from "react";

import tcsLogo from "../../assets/images/SuccessStories/tcs-logo.png";
import capgeminiLogo from "../../assets/images/SuccessStories/capgemini-logo.png";
import rahulImg from "../../assets/images/SuccessStories/rahul.png";
import megha1Img from "../../assets/images/SuccessStories/megha1.png";
import megha2Img from "../../assets/images/SuccessStories/megha2.png";
import arrowIcon from "../../assets/images/SuccessStories/arrow-left-01.png";


// data
const testimonialsData = [
  {
    id: 1,
    companyLogo: tcsLogo,
    companyName: "TATA Consultancy Services",
    feedback:
      "The personalized feedback on my portfolio helped me identify my weaknesses and turn them into strengths. Thanks to this platform, I secured a job within weeks of applying!",
    name: "Rahul Choudhary",
    role: "UX Designer",
    avatar: rahulImg,
  },
  {
    id: 2,
    companyLogo: capgeminiLogo,
    companyName: "Capgemini",
    feedback:
      "I was struggling to get interviews, but after following the resume tips and improving my skill score, I finally landed my dream role. This platform’s AI mentor was a game-changer.",
    name: "Megha Patel",
    role: "Full Stack Developer",
    avatar: megha1Img,
  },
  {
    id: 3,
    companyLogo: capgeminiLogo,
    companyName: "Capgemini",
    feedback:
      "I was struggling to get interviews, but after following the resume tips and improving my skill score, I finally landed my dream role. This platform’s AI mentor was a game-changer.",
    name: "Megha Patel",
    role: "Full Stack Developer",
    avatar: megha2Img,
  },
  {
    id: 4,
    companyLogo: tcsLogo,
    companyName: "TATA Consultancy Services",
    feedback:
      "The personalized feedback on my portfolio helped me identify my weaknesses and turn them into strengths. Thanks to this platform, I secured a job within weeks of applying!",
    name: "Rahul Choudhary",
    role: "UX Designer",
    avatar: rahulImg,
  },
  {
    id: 5,
    companyLogo: capgeminiLogo,
    companyName: "Capgemini",
    feedback:
      "I was struggling to get interviews, but after following the resume tips and improving my skill score, I finally landed my dream role. This platform’s AI mentor was a game-changer.",
    name: "Megha Patel",
    role: "Full Stack Developer",
    avatar: megha1Img,
  },
  {
    id: 6,
    companyLogo: capgeminiLogo,
    companyName: "Capgemini",
    feedback:
      "I was struggling to get interviews, but after following the resume tips and improving my skill score, I finally landed my dream role. This platform’s AI mentor was a game-changer.",
    name: "Megha Patel",
    role: "Full Stack Developer",
    avatar: megha2Img,
  },
];

const SuccessStories = () => {
  const [showAll, setShowAll] = useState(false);
  const [isMobile, setIsMobile] = useState(false);

  // detect mobile view
  useEffect(() => {
    const handleResize = () => {
      setIsMobile(window.innerWidth < 640);
    };
    handleResize();
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  // if mobile => always show all 6 cards
  const visibleTestimonials = isMobile
    ? testimonialsData
    : showAll
    ? testimonialsData
    : testimonialsData.slice(0, 3);

  return (
    <section className="py-12 bg-white">
      {/* Header */}
      <div className="text-center mb-15">
        <h2 className="text-4xl md:text-5xl lg:text-6xl font-semibold text-[#0056D2]">
          Hear From Our Success Stories
        </h2>
      </div>

      {/* Responsive Layout */}
      <div
        className="
          flex sm:grid 
          overflow-x-auto sm:overflow-visible 
          snap-x snap-mandatory sm:snap-none 
          gap-6 
          pb-6 mb-2
          layout grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 
          items-stretch
          
        ">
        {visibleTestimonials.map((testimonial) => (
          <div
            key={testimonial.id}
            className="
              bg-white border border-gray-200 rounded-2xl p-6 md:p-8 lg:p-12
              shadow-[0_0_12px_rgba(0,0,0,0.1)] hover:shadow-[0_0_20px_rgba(0,0,0,0.15)] 
              transition-all duration-300 
              flex flex-col justify-between 
              shrink-0
              snap-center sm:snap-none 
              w-[85%] sm:w-auto
            ">
            <div>
              <div className="flex flex-col items-start">
                <img
                  src={testimonial.companyLogo}
                  alt={testimonial.companyName}
                  className="w-24 md:w-40 -mt-4 md:-mt-6 mb-4 h-18 md:h-20"
                />
                <h3 className="text-[#0056D2] text-3xl md:text-4xl ">
                  {testimonial.companyName}
                </h3>
              </div>

              <p className="text-[#333333] my-7 font-jost text-lg lg:text-2xl">
                “{testimonial.feedback}”
              </p>
            </div>

            <div className="flex items-center gap-3 font-jost mt-auto">
              <img
                src={testimonial.avatar}
                alt={testimonial.name}
                className="h-10 w-10 rounded-full object-cover"
              />
              <div className="flex flex-col justify-center leading-tight">
                <h4 className="text-gray-800 font-medium text-xl mb-1">
                  {testimonial.name}
                </h4>
                <p className="text-gray-500 font-jost text-xl">
                  {testimonial.role}
                </p>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* See More / See Less Button (hidden in mobile) */}
      <div className="flex justify-end  ">
        <button
          onClick={() => setShowAll(!showAll)}
          className="hidden sm:flex text-[#0056D2] text-[1.2rem] font-medium hover:underline items-center gap-2 mr-35 cursor-pointer"
        >
          {showAll ? "See Less" : "See More"}
          <img
            src={arrowIcon}
            alt="arrow icon"
            className={`h-5 w-5 inline-block transition-transform duration-300 ${
              showAll ? "rotate-180" : ""
            }`} 
          />
        </button>
      </div>
    </section>
  );
};

export default SuccessStories;
