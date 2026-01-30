import React from "react";
import Female from "../../assets/images/HomeBannerImages/female.svg";
import Male from "../../assets/images/HomeBannerImages/male.svg";
import Line3 from "../../assets/images/HomeBannerImages/line3.svg";
import Highlight14 from "../../assets/images/HomeBannerImages/highlight14.svg";

const HeroSection = () => {
  return (
    <section className="relative font-jost overflow-visible min-h-screen flex items-center justify-center px-4 pb-0">
      <div className="absolute inset-0 overflow-visible h-full">
        <div className="absolute w-[15rem] h-[15rem] md:w-[18rem] md:h-[18rem] bg-[#FEDC83] opacity-90 blur-[10rem] rounded-full top-[8%] left-[5%] z-0 border-2 border-yellow-500" />
        <div className="absolute w-[20rem] h-[20rem] md:w-[22rem] md:h-[22rem] bg-[#85BCF4] opacity-70 blur-[18rem] rounded-full top-[15%] left-1/2 -translate-x-1/2 z-10 border-2 border-blue-500" />
        <div className="absolute w-[20rem] h-[20rem] md:w-[24rem] md:h-[24rem] bg-[#FDA6AE] opacity-50 blur-[15rem] rounded-full bottom-[5%] right-[5%] z-20" />
      </div>

      
      <img
        src={Female}
        alt="Female professional"
        className="absolute top-[10%] sm:top-[11%] md:top-[10%] lg:top-[16%] xl:top-[18%] right-[4%] w-[7rem] sm:w-[10rem] md:w-[12rem] lg:w-[14rem] object-contain z-30"
      />
      <img
        src={Male}
        alt="Male professional"
        className="absolute hidden lg:block left-[9%] w-[12rem] xl:w-[14rem] object-contain bottom-[2.8rem] z-30"
      />

      <header className="text-center w-[95%] sm:w-[90%] md:w-[85%] mx-auto translate-y-[2rem] sm:translate-y-[2.5rem] md:translate-y-[3rem] lg:translate-y-[3.5rem] z-30">
        <h1 className="font-open-sans font-medium text-[2rem] sm:text-[3rem] md:text-[5rem] leading-tight mb-6">
          <span className="text-[#444444]">Elevate Your </span>
          <span className="text-[#0056D2] inline-block">
            Skill
            <span className="relative inline-block">
              <span className="relative block">
                s
                <img
                  src={Highlight14}
                  alt="Highlight underline"
                  className="absolute w-[4rem] h-[4rem] top-[-0.2rem] left-[1.4rem] rotate-[5deg]"
                />
              </span>
            </span>
            ,
          </span>
          <br />
          <span className="text-[#444444]">Achieve Your </span>
          <span className="text-[#0056D2] relative inline-block">
            Goals
            <img
              src={Line3}
              alt="Line highlight under Goals"
              className="absolute top-full left-[3rem] mt-[-0.9rem] w-[11rem] sm:w-[14rem] md:w-[17rem] lg:w-[18rem]"
            />
          </span>
        </h1>

        <p className="text-[1.05rem] sm:text-[1.25rem] md:text-[1.875rem] leading-snug sm:leading-relaxed text-black capitalize max-w-full sm:max-w-[36rem] md:max-w-[54rem] mx-auto">
          Whether you're building your portfolio or searching for top talent, our AI has you covered.
        </p>

        <p className="text-[0.10rem] sm:text-[1.125rem] md:text-[1.5rem] leading-relaxed text-black capitalize max-w-full sm:max-w-[28rem] md:max-w-[32rem] mx-auto mt-6">
          Enhance Your Portfolio and Skills with AI Insights
        </p>

        <button className="mt-4 sm:mt-8 w-[11rem] sm:w-[13rem] md:w-[17rem] h-[3rem] sm:h-[3.25rem] md:h-[3.5rem] bg-[#0056D2] rounded-2xl text-white font-normal text-[1.35rem] sm:text-[1.5rem] md:text-[1.75rem] transition-transform duration-300 hover:scale-105 cursor-pointer">
          Boost My Career
        </button>
      </header>
    </section>
  );
};

export default HeroSection;
