import React from "react";
import FemaleImg from "../../assets/images/PathBeginsImage/Female.svg";
import EllipseImg from "../../assets/images/PathBeginsImage/imgellipse.png";

const PathBegins = () => {
  return (
    <section className="layout flex flex-col items-center py-10 md:py-20 font-jost">
      <div className="w-full flex flex-col lg:flex-row items-center lg:items-start gap-y-10 md:gap-x-44">

        {/* Pink Div */}
        <article className="relative bg-[#FFD9DD] rounded-2xl flex flex-col items-center justify-center text-center
                            w-full sm:w-11/12 md:w-5/6 lg:w-3/4
                            px-7 pt-12 pb-12 mb-6 md:mb-0
                            min-h-[30vh] md:min-h-[28vh] lg:min-h-[40vh]
                            mt-18 sm:mt-20 md:mt-24 lg:mt-28 xl:mt-32
                            overflow-hidden">
          <img 
            src={EllipseImg} 
            alt="Ellipse Background"
            className="absolute top-0 left-14 sm:left-10 md:left-12 w-3/5 sm:w-3/5 md:w-2/3
                       h-auto pointer-events-none select-none object-contain opacity-90" 
          />
          <header className="relative z-10">
            <h2 className="text-[#0056D2] font-medium text-3xl sm:text-4xl md:text-4xl lg:text-[2.75rem] xl:text-[3rem]
                           mt-7 mb-6 leading-tight px-1 sm:px-2 md:px-1">
              Your Career Path Begins Here
            </h2>
            <p className="text-[#333333] text-base sm:text-lg md:text-[1.375rem] leading-relaxed
                          mx-2 sm:mx-4 md:mx-6 mt-6 mb-0">
              Empowering You To Build Skills, Gain Certifications, And Land Your Dream Role With Tailored Career Guidance.
            </p>
          </header>
        </article>

        {/* Female Image */}
        <div className="relative flex justify-center items-center w-full md:w-3/5 lg:w-auto mt-4 sm:mt-6 md:mt-7">
          <img
            src={FemaleImg}
            alt="Career Path Mentor"
            className="w-64 sm:w-80 md:w-[24rem] lg:w-[36rem] xl:w-[40rem] object-contain"
          />
        </div>

      </div>
    </section>
  );
};

export default PathBegins;
