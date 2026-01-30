import React from 'react'
import LeftImg from "../../assets/images/ExplorePaths/LeftImg.png"
import ExploreImg from "../../assets/images/ExplorePaths/ExploreImg.png"

const ExplorePaths = () => {
  return (
      <div className="w-full px-4 sm:px-6 md:px-8 mt-10 ">
  
        {/* Discover section */}
        <div className="w-full flex justify-center md:items-center m-0">
          
          <div className="bg-[#FFD9DD] w-[95%] 
               rounded-[20px] flex flex-col lg:flex-row relative overflow-hidden mx-auto  pl-3">
  
            {/* LEFT SIDE */}
            <div className="relative w-full flex flex-col justify-center items-start  lg:items-start text-left lg:text-left">
              
              
  
              <div className="relative z-10 p-8 md:p-12">
  
                <h2 className="relative z-10 font-sans w-full sm:w-[80%] md:w-[520px] lg:w-[416px]  font-semibold text-5xl sm:text-[44px] md:text-[56px]
                  leading-[1.1] tracking-[0px] capitalize text-[#0056D2] mb-6 md:mb-6 mt-1 ml-0 ">
                  Learn. Grow Succeed.
                </h2>
  
               
                <p className="relative z-10 text-[#333] text-base sm:text-[18px] md:text-[18px] leading-relaxed md:leading-[30px] 
                  w-full  md:h-auto
                  capitalize mb-8 md:mb-12 py-2 mx-auto lg:mx-0 ">
                  Every skill you learn builds your future. Our platform provides curated courses and resources
                 to help you advance, improve your score, and reach your career goals.
                </p>
  
                
                <button className="relative z-10 bg-[#0056D2] text-white text-base sm:text-[17px] md:text-[18px] w-[220px] sm:w-[250px] md:w-[299px] h-12 sm:h-12 md:h-14
                  px-5 sm:px-6 md:px-[30px] py-3 rounded-2xl mx-auto lg:mx-0">
                  Explore Learning Paths
                </button>

                 {/* LeftBg  */}
                <img
                    src={LeftImg}
                    alt=""
                    className="absolute hidden lg:block w-[180px] sm:w-[250px] lg:w-[500px] flex justify-center
                    lg:left-2 bottom-0 lg:-bottom-6
                    object-contain max-w-full h-auto"
                /> 
              </div>
            </div>
  
            
            
            <div className="relative w-full flex justify-center items-center  flex-row gap-4 mb-4 overflow-hidden h-[300px] md:h-[450px]">
              
              {/* RightBG  */}
              <img
                src={ExploreImg}
                alt=""
                className="w-full h-[360px] sm:h-[450px] lg:h-[500px] object-contain pt-12 sm:pt-6"
              />
  
              
            </div>
          </div>
        </div>
        </div>
  )
}

export default ExplorePaths
