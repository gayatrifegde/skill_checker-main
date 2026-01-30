import React from "react";

const EnhanceSkills = () => {
  return (
    <section
      className="
        layout
        flex flex-col items-center justify-center text-center
        bg-[#FFD9DD] rounded-2xl my-12
        px-2 sm:px-3 md:px-4 lg:px-3
        pt-10 sm:pt-12 md:pt-16
        pb-6 sm:pb-8 md:pb-10 
        font-jost
      "
    >
      <header className="mb-6 sm:mb-7 md:mb-8">
        <h2
          className="
            text-[#0056D2] capitalize font-semibold font-['Open Sans']
            text-3xl sm:text-4xl md:text-5xl lg:text-6xl
            leading-snug sm:leading-snug md:leading-tight lg:leading-tight
            mb-4 sm:mb-6 md:mb-8
            -translate-y-1 sm:-translate-y-2
          "
        >
          Highlight Your Expertise
        </h2>
        <p
          className="
            text-[#333333] capitalize font-normal
            text-lg sm:text-xl md:text-2xl lg:text-3xl
            leading-relaxed sm:leading-relaxed md:leading-snug
            max-w-full
          "
        >
          Display your strongest skills and validate them with assessments and
          certifications.
        </p>
      </header>

      <p
        className="
          text-[#333333] capitalize font-normal
          text-lg sm:text-xl md:text-2xl lg:text-3xl
          leading-relaxed sm:leading-relaxed md:leading-snug
          max-w-full
          mb-[3.75rem]   
        "
      >
        Your Skill Score evaluates your expertise in key areas. Improving your skills and showcasing them in your portfolio increases your chances of matching with the right job opportunities.
      </p>

      <button
        className="
          bg-[#0056D2] text-white capitalize font-large rounded-xl
          text-[1.15rem] sm:text-[1.28rem] md:text-[1.38rem] lg:text-[1.45rem]
          cursor-pointer
          py-2 sm:py-3 md:py-3
          px-4 sm:px-6 md:px-10
          transition-transform duration-300 hover:scale-105
        "
      >
        Enhance My Skills
      </button>
    </section>
  );
};

export default EnhanceSkills;
