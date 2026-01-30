import React from "react";
import Group from "../../assets/images/advice/men.png"; // correct path & extension

export default function CheckEmployability() {
  return (
    <section
      className="
        flex flex-col lg:flex-row gap-10
        px-4 md:px-0 lg:px-0
        py-12 md:py-20
        bg-white relative overflow-hidden
        ml-4 mr-4 md:ml-[50px] md:mr-[50px]
      "
    >
      {/* Left: Image */}
      <div className="relative w-full lg:w-1/2 flex justify-center">
        <img
          src={Group}
          alt="student"
          className="w-[290px] md:w-[600px] lg:w-[680px] relative z-10"
        />
      </div>

      {/* Right: Text Content */}
      <div className="w-full lg:w-1/2 text-center lg:text-left">
        <h2 className="text-[36px] lg:text-[44px] text-[#0A58CA] leading-tight font-semibold font-sans">
          Measure Your <br /> Market-Readiness
        </h2>
        <p className=" mt-6 d font-regular font-[jost] text-[#333333] text-2xl leading-[34px]">
          Gauge Your Readiness For The Job Market. A Strong <br />
          Employability Score Helps Recruiters See Your Potential. <br />
            Understand How Prepared You Are  For Job Opportunities With A <br /> 
             Comprehensive Employability Score.
        </p>
        <button className="mt-8 px-8 py-3 bg-[#0A58CA] text-white text-lg font-regular hover:bg-[#0847a5] transition rounded-[14px] font-jost">
          Check My Employability
        </button>
      <div className="w-full lg:w-1/2 text-center lg:text-left lg:mt-25 mt-0 md:mt-0 md:py-0">
        <h2
          className="
            text-[29px]           /* mobile */
            md:text-[34px]        /* ✅ calmer size on tablet */
            lg:text-[44px]        /* desktop unchanged */
            font-semibold text-[#0056D2]
            lg:mb-[1.875rem]
            leading-[32px]        /* mobile line-height */
            md:leading-[42px]     /* ✅ better line-height on tablet */
            lg:leading-tight      /* desktop unchanged */
            px-3 md:px-4 lg:px-0  /* a bit more side space on tablet only */
          "
        >
          Measure Your 
          <br />
          Market-Readiness
        </h2>

        <p
          className="
            text-[17px]           /* mobile unchanged */
            md:text-[22px]        /* ✅ more reasonable tablet size */
            lg:text-[1.60rem]        /* desktop stays like before (25px) */
            text-[#333333]
            mt-3 md:mt-5 lg:mt-6  /* slightly tighter on tablet */
            leading-[1.6]
            font-[Jost]
            lg:text-start
            lg:leading-9
            md:text-center
           
            px-5 md:px-6 lg:px-0  /* extra padding on tablet, reset on desktop */
          "
        >
          Gauge your readiness for the job market. A strong 
          <br />
          employability score helps recruiters see your potential. 
          <br />
          Understand how prepared you are
          for job opportunities with a 
          <br />
          comprehensive employability score.
        </p>

        <button
  className="
    mt-5 md:mt-7 lg:mt-9
    px-6 md:px-10 lg:px-8          /* More padding on tablet */
    py-3 md:py-4 lg:py-3           /* Taller button on tablet */
    bg-[#0A58CA] text-white
    text-sm md:text-2xl lg:text-lg  /* Bigger text ONLY on tablet */
    font-normal rounded-[0.875rem] 
    text-[Jost]
    shadow hover:bg-[#0847a5] transition
  "
>
  Check My Employability
</button>

      </div>
    </section>
  );
}
