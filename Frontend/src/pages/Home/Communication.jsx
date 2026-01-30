import React from "react";
import Bg from "../../assets/images/Communication/Bg.png";
import People from "../../assets/images/Communication/People.png";

const Communication = () => {
  return (
    <div className="w-full layout">
      <div
        className=" h-auto 
            rounded-[20px] flex flex-col-reverse md:flex-col lg:flex-row items-center justify-between  relative overflow-hidden ">
        {/* LEFT SIDE */}

        <div className="relative w-full lg:w-[600px] boreder flex justify-center items-center flex-row mt-6 md:mt-0 lg:ml-[-30px]">
          <img
            src={People}
            alt=""
            className="relative w-full  z-10 object-contain max-w-full h-auto "
          />
        </div>

        {/* RIGHT SIDE */}
        <div
          className="bg-[#FFF4E5] lg:px-8
              text-left md:text-left rounded-4xl sm:rounded-2xl md:rounded-[20px] p-6  pb-6 md:pt-[30px] 
              relative overflow-hidden capitalize flex flex-col justify-center items-start ">
          <h2
            className="text-[#0056D2] w-full md:w-[590px] 
                font-semibold text-4xl sm:text-[42px] md:text-[46px] xl:text-[54px] leading-tight
                relative z-10 xl:ml-8">
            Master Your Communication Skills
          </h2>

          <p
            className="text-[#333] text-base sm:text-[18px] md:text-[18px] xl:text-[20px] mt-4 md:mt-5 w-full sm:w-[85%] lg:w-[450px] xl:w-[550px] leading-relaxed
               relative z-10   md:mx-0 xl:ml-8">
            Enhance your communication skills with
            personalized guidance. Whether for interviews,
            networking, or workplace interactions, our
            platform provides exercises, real-time feedback,
            and practice tests to help you become a
            confident communicator.
          </p>

          <button
            className="bg-[#0056D2] text-white text-base sm:text-[16px] md:text-[17px] w-[240px] sm:w-[300px] md:w-[310px] h-12 sm:h-[42px] md:h-14 
              rounded-2xl mt-6 md:mt-[25px] relative z-10 md:mx-0 xl:ml-8">
            Improve My Communication Skills
          </button>

          <img
            src={Bg}
            alt=""
            className=" w-[200px] sm:w-[400px] md:w-[400px] sm:h-[200px] md:h-[180px] bottom-0 right-0 absolute object-cover z-0 opacity-80 max-w-full h-auto"
          />
        </div>
      </div>
    </div>
  );
};

export default Communication;
