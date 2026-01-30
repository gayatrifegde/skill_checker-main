import React from "react";
import GroupImg from "../../assets/images/JobAlert/GroupImg.svg";

const JobAlerts = () => {
  return (
    <section
      className="
        max-w-[22rem]      /* ✅ Smaller width ONLY on mobile */
        md:max-w-[50rem]   /* Tablet & Desktop remain original */
        lg:max-w-[90rem]   
        mr-auto ml-auto 
        bg-[#FBDADA] rounded-2xl 
        px-[0rem] py-[0rem] lg:py-[0rem]
      "
    >
      
      {/* Main container */}
      <div className="max-w mx-auto grid grid-cols-1 md:grid-cols-2 items-center mt-0 mb-0">

        {/* LEFT CONTENT */}
        <div className="text-center md:text-left px-6 md:px-0">

          <h2
            className="
              text-[2.375rem] md:text-3xl md:ml-7 
              md:mt-7 md:mb-0 lg:text-5xl 
              font-semibold text-[#0056D2] leading-snug font-openSans
              mt-[2rem] md:mt-0
              font-sans
            "
          >
            Explore Opportunities <br /> Tailored Just For You
          </h2>

          <p
            className="
              text-[1.15rem]
              text-[#333333] 
              md:text-[1.10rem] 
              lg:text-[1.375rem] 
              md:ml-7 md:mt-7 
              leading-7
              mt-[1.5rem]
              mb-[0rem] 
              font-normal  font-jost
            "
          >
            Browse top roles, discover industry leaders, and apply with confidence. 
            Your next big opportunity is just a click away.
          </p>

          <button
            className="
              w-[14.375rem] h-[3.5rem] rounded-[0.875rem] 
              md:ml-7 md:mt-7 md:mb-6 
              mt-[1.8rem]
              bg-[#0056D2] text-white 
              px-[2rem] py-[0.75rem] rounded-xl 
              text-sm md:text-base font-normal 
              hover:bg-[#003b9d] transition duration-300 font-jost
            "
          >
            Sign Up For Job Alerts
          </button>
        </div>

        {/* RIGHT IMAGE */}
        <div className="flex justify-center md:justify-end">
          <img
            src={GroupImg}
            alt="People working"
            className="mt-0 max-w-[20rem] md:max-w-[20rem] lg:max-w-[50rem]"
          />
        </div>

      </div>
    </section>
  );
};

export default JobAlerts;