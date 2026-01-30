import React from "react";
import OptimizeResumeImage from "../../assets/images/Portfolio/OptimizeResume.png";

const OptimizeResume = () => {
  const data = {
    heading: "Craft Your Professional Narrative",
    description1:
      "Highlight Your Experience And Skills To Showcase Your Professional Journey.",
    description2:
      "Make Your Resume Work For You. A Higher Resume Score Translates Into Better Employer Engagement And Improved Job Prospects.",
    buttonText: "Optimize My Resume",
  };

  return (
    <section className="w-full py-12 lg:py-20">
      <div className="layout">

       
        <div className="flex flex-col md:flex-row items-center justify-between gap-8 md:gap-12 lg:gap-16">
          
          {/* LEFT SECTION */}
          <article className="w-full md:w-[55%] space-y-2">
            <header>
              <h1 className="text-4xl sm:text-5xl lg:text-6xl text-[#0056D2] font-semibold leading-tight pb-4">
                {data.heading}
              </h1>
            </header>

            {/* Reduced gap between two p tags */}
            <div className="space-y-1">
              <p className="text-gray-700 text-lg sm:text-xl md:text-2xl leading-snug pt-3">
                {data.description1}
              </p>

              <p className="text-gray-700 text-lg sm:text-xl md:text-2xl leading-snug pt-1">
                {data.description2}
              </p>
            </div>

            <button className="bg-[#0056D2] text-white text-xl sm:text-xl md:text-2xl rounded-xl hover:bg-[#004BB5] transition duration-300 mt-8 py-3 sm:py-3.5 px-6 sm:px-8">
              {data.buttonText}
            </button>
          </article>

          {/* RIGHT IMAGE */}
          <figure className="relative w-[300px] h-[300px] sm:w-[420px] sm:h-[500px] md:w-[500px] md:h-[560px] lg:w-[550px] lg:h-[600px] flex items-end justify-center">
            <img
              src={OptimizeResumeImage}
              alt="Professional businessman in formal attire"
              className="w-full h-full object-cover object-top"
            />
          </figure>

        </div>
      </div>
    </section>
  );
};

export default OptimizeResume;