import React from "react";
import BackImage from "../../assets/images/DreamJob/BackImage.png"

const DreamJob = () => {
  return (
        <section className="w-[95%] lg:w-[90%] mx-auto mt-40 font-[Jost,sans-serif]">
      <div
        className="
          bg-[#FEF5DC] rounded-2xl flex flex-col items-center justify-center text-center relative
          h-auto sm:h-56 md:h-60 lg:h-54 px-4 sm:px-6 md:px-8 py-6 md:py-8
        "
      >
          {/* BG IMAGE */}

          <img
              src={BackImage}
              alt=""
              className="absolute w-48 sm:w-80 lg:w-96 flex justify-center
              sm:left-1/6 lg:left-4 xl:left-52 top-0
              object-contain max-w-full h-auto"
          />


        {/*  Main Heading */}
        <h1
          className=" 
            text-[#0056D2] font-semibold capitalize text-center leading-tight 
            md:leading-[4.5rem] lg:leading-[5rem] text-[1.4rem] sm:text-[1.75rem]
            z-10 md:text-[2.1rem] lg:text-[2.8rem] max-w-xs sm:max-w-2xl md:max-w-3xl lg:max-w-4xl
          "
        >
          Find Your Dream Job Faster
        </h1>

        {/*  Subtext */}
        <p
          className="
            text-[#333333] font-normal capitalize text-center mt-3 leading-snug
            md:leading-[2rem] lg:leading-[2.1rem] text-[0.9rem] sm:text-[1rem] md:text-[1.2rem] lg:text-[1.5rem]
            max-w-sm sm:max-w-xl md:max-w-2xl lg:max-w-3xl z-10
          "
        >
          Explore job opportunities tailored to your skills and interests.
        </p>

        <button className="bg-[#0056D2] text-white rounded-[10px] w-auto z-10
        py-1.5 sm:py-2 md:py-3 lg:py-2 px-3 sm:px-5 md:px-6 text-lg sm:text-sm md:text-2xl lg:text-md mt-4 ">
          See Personalized Jobs
        </button>
      </div>
    </section>
  )
};

export default DreamJob;