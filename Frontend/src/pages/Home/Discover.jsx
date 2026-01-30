import React from 'react'
import DisImg from "../../assets/images/Discover/DisImg.png"
import LeftBg from "../../assets/images/Discover/LeftBg.png"

const Discover = () => {
  return <section className="w-full sm:px-6 md:px-8 mt-10">
  
        {/* Discover section */}
        <div className="w-full  flex justify-center md:items-center xl:items-center">
          
          <div className="bg-[#FFD9DD] w-[95%] h-auto 
               rounded-[20px] flex flex-col lg:flex-row relative overflow-hidden mx-auto p-6 sm:p-8 md:p-6 mb-10 md:mb-20">
  
            {/* LEFT SIDE */}
            <div className="relative w-full flex flex-col justify-center  items-start text-left pl-4 sm:p-8 md:p-8 lg:p-12 ">
              
              {/* LeftBg  */}
              <img
                src={LeftBg} 
                alt=""
                className="absolute w-[180px] sm:w-[250px] lg:w-[350px] flex justify-center
                 sm:left-[10%] lg:left-[90px] -top-6 sm:-top-8 md:-top-10 lg:-top-6
                 object-contain max-w-full h-auto"
              />
  
              <div className="relative z-10">
  
                <h2 className=" font-sans w-full sm:w-[500px] md:w-[670px] lg:w-[416px]  font-semibold text-5xl sm:text-[44px] md:text-[62px]
                  leading-[1.1] tracking-[0px] capitalize text-[#0056D2] mb-6 md:mb-6 mt-1 mx-auto lg:mx-0 ">
                  Discover Your Career Path
                </h2>
  
               
                <p className=" text-[#333] text-base sm:text-[18px] md:text-[18px] leading-relaxed md:leading-[30px] 
                  w-full xl:w-2xl  md:h-auto md:pr-24
                  capitalize mb-8 md:mb-12 py-2 mx-auto lg:mx-0 ">
                  Unlock tailored career paths for your role. Whether you're a
                  designer, developer, or marketer, our platform offers step-by-step
                  guidance to boost your skills, earn certifications, and connect
                  with top job opportunities.
                </p>
  
                
                <button className=" bg-[#0056D2] text-white text-base sm:text-[17px] md:text-[18px] w-[220px] sm:w-[250px] md:w-[299px] h-12 sm:h-12 md:h-14
                  px-5 rounded-2xl">
                  Explore My Career Path
                </button>
              </div>
            </div>


              <div className="relative w-full flex justify-center items-center md:mt-0 flex-row gap-4 mb-4 overflow-hidden h-[300px] md:h-[450px]">
                            
              {/* RightBG  */}
                <img
                src={DisImg}
                alt=""
                className="w-full h-[360px] sm:h-[450px] lg:h-[600px] object-contain pt-12 sm:pt-6"
                />
                
              </div>
  
              
            </div>
          </div>
        {/* </div> */}
        </section>
    
  
}

export default Discover







