import React from "react";
import { FaChevronRight } from "react-icons/fa6";
import one from "../../assets/icons/one.png";
import two from "../../assets/icons/two.png";
import three from "../../assets/icons/three.png";
import four from "../../assets/icons/four.png";
import five from "../../assets/icons/five.png";

function BuildCareer() {
  return (
    <section>
      <h2 className="text-[2rem] sm:text-[2.8125rem] md:text-[3.75rem] font-semibold text-[#004BB7] text-center pt-3">
        Pathway For Building Your Career
      </h2>

      {/* MOBILE CAROUSEL */}
      <section className="block md:hidden mt-10 pb-10">
        <div className="flex overflow-x-auto snap-x snap-mandatory space-x-5 px-4 scrollbar-hide">

          {/* CARD 1 */}
          <article className="snap-center flex-shrink-0 w-[13.1875rem] h-[22.5rem] flex justify-center mb-5">
            <section className="w-[13.1875rem] h-94 flex justify-center items-center">
              <article className="w-full h-[18.75rem] border-[0.3125rem] relative flex 
              items-center justify-center border-[#6DAAFF] p-3 text-center 
              rounded-tl-[1.5625rem] rounded-bl-[1.5625rem] rounded-tr-[1.5625rem] rounded-br-none">

                <p>Upload Portfolio or <br /> Resume</p>

                <div className="absolute w-3 h-[15rem] -bottom-3 bg-white -right-2 -rounded-xl"></div>
                <div className="absolute w-2 h-1 -bottom-1 bg-white -right-1 rounded-xl"></div>

                <figure className="absolute w-[3.75rem] h-[3.75rem] -top-8 flex justify-center items-center 
                rounded-md bg-[#6DAAFF]">
                  <img src={one} alt="" className="w-[2.5rem] h-[2.5rem]" />
                </figure>

                <FaChevronRight className="absolute w-5 h-8 -bottom-5 right-0 text-[#6DAAFF]" />
              </article>
            </section>
          </article>

          {/* CARD 2 */}
          <article className="snap-center flex-shrink-0 w-[13.1875rem] h-[22.5rem] flex justify-center">
            <section className="w-[13.1875rem] h-[22.5rem] flex justify-center items-center">
              <article className="w-full h-[18.75rem] border-[0.3125rem] relative flex 
              items-center justify-center border-[#FFD36D] p-3 text-center font-semibold
              rounded-tl-[1.5625rem] rounded-bl-[1.5625rem] rounded-tr-[1.5625rem] rounded-br-none">

                <p>Get Your <br /> Employability Score</p>

                <div className="absolute w-3 h-[15rem] -bottom-3 bg-white -right-2 rounded-xl"></div>
                <div className="absolute w-2 h-1 -bottom-1 bg-white -right-1 rounded-xl"></div>

                <figure className="absolute w-[3.75rem] h-[3.75rem] -top-8 flex justify-center items-center 
                rounded-md bg-[#FFD36D]">
                  <img src={four} alt="" className="w-[2.5rem] h-[2.5rem]" />
                </figure>

                <FaChevronRight className="absolute w-5 h-8 -bottom-5 right-0 text-[#FFD36D]" />
              </article>
            </section>
          </article>

          {/* CARD 3 */}
          <article className="snap-center flex-shrink-0 w-[13.1875rem] h-[22.5rem] flex justify-center">
            <section className="w-[13.1875rem] h-[22.5rem] flex justify-center items-center">
              <article className="w-full h-[18.75rem] border-[0.3125rem] relative flex 
              items-center justify-center border-[#FF7C87] p-3 text-center font-semibold
              rounded-tl-[1.5625rem] rounded-bl-[1.5625rem] rounded-tr-[1.5625rem] rounded-br-none">

                <p>Receive Personalized <br /> Feedback from AI</p>

                <div className="absolute w-3 h-[15rem] -bottom-3 bg-white -right-2 rounded-xl"></div>
                <div className="absolute w-2 h-1 -bottom-1 bg-white -right-1 rounded-xl"></div>

                <figure className="absolute w-[3.75rem] h-[3.75rem] -top-8 flex justify-center items-center 
                rounded-md bg-[#FF7C87]">
                  <img src={two} alt="" className="w-[2.5rem] h-[2.5rem]" />
                </figure>

                <FaChevronRight className="absolute w-5 h-8 -bottom-5 right-0 text-[#FF7C87]" />
              </article>
            </section>
          </article>

          {/* CARD 4 */}
          <article className="snap-center flex-shrink-0 w-[13.1875rem] h-[22.5rem] flex justify-center">
            <section className="w-[13.1875rem] h-[22.5rem] flex justify-center items-center">
              <article className="w-full h-[18.75rem] border-[0.3125rem] relative flex 
              items-center justify-center border-[#FFD36D] p-3 text-center font-semibold
              rounded-tl-[1.5625rem] rounded-bl-[1.5625rem] rounded-tr-[1.5625rem] rounded-br-none">

                <p>Complete Skill- <br /> Building Tasks</p>

                <div className="absolute w-3 h-[15rem] -bottom-3 bg-white -right-2 rounded-xl"></div>
                <div className="absolute w-2 h-1 -bottom-1 bg-white -right-1 rounded-xl"></div>

                <figure className="absolute w-[3.75rem] h-[3.75rem] -top-8 flex justify-center items-center 
                rounded-md bg-[#FFD36D]">
                  <img src={five} alt="" className="w-[2.5rem] h-[2.5rem]" />
                </figure>

                <FaChevronRight className="absolute w-5 h-8 -bottom-5 right-0 text-[#FFD36D]" />
              </article>
            </section>
          </article>

          {/* CARD 5 */}
          <article className="snap-center flex-shrink-0 w-[13.1875rem] h-[22.5rem] flex justify-center">
            <section className="w-[13.1875rem] h-[22.5rem] flex justify-center items-center">
              <article className="w-full h-[18.75rem] border-[0.3125rem] relative flex 
              items-center justify-center border-[#6DAAFF] p-3 text-center font-semibold
              rounded-tl-[1.5625rem] rounded-bl-[1.5625rem] rounded-tr-[1.5625rem] rounded-br-none">

                <p>Apply to <br /> Jobs</p>

                <div className="absolute w-3 h-[15rem] -bottom-3 bg-white -right-2 rounded-xl"></div>
                <div className="absolute w-2 h-1 -bottom-1 bg-white -right-1 rounded-xl"></div>

                <figure className="absolute w-[3.75rem] h-[3.75rem] -top-8 flex justify-center items-center 
                rounded-md bg-[#6DAAFF]">
                  <img src={three} alt="" className="w-[2.5rem] h-[2.5rem]" />
                </figure>

                <FaChevronRight className="absolute w-5 h-8 -bottom-5 right-0 text-[#6DAAFF]" />
              </article>
            </section>
          </article>

        </div>
      </section>

      {/* DESKTOP + TABLET */}
      <section className="hidden md:flex justify-center layout items-start gap-15 sm:gap-3 md:gap-5 mt-20 mb-20 overflow-visible flex-nowrap px-4">

        {/* CARD 1 */}
        <article className="w-[13.1875rem] h-[22.5rem] flex justify-center items-center">
          <article className="w-full h-[18.75rem] border-[0.3125rem] relative flex 
          items-center justify-center rounded-tl-[1.5625rem] rounded-bl-[1.5625rem] rounded-tr-[1.5625rem] rounded-br-none 
          border-[#6DAAFF] p-3 text-center ">
            <p>Upload Portfolio or <br /> Resume</p>

            <div className="absolute w-3 h-[16.5rem] -bottom-3 bg-white -right-2 -rounded-xl"></div>
            <div className="absolute w-2 h-1 -bottom-1 bg-white -right-1 rounded-xl"></div>
            <div className="absolute w-[3.5px] h-1  top-[33px] bg-[#6DAAFF] -right-[3.5px] rounded-[100%]"></div>

            <figure className="absolute w-[3.125rem] h-[3.125rem] sm:w-[3.75rem] sm:h-[3.75rem] 
            -top-8 flex justify-center items-center rounded-md bg-[#6DAAFF]">
              <img src={one} alt="" className="w-[2.25rem] h-[2.25rem] sm:w-[2.5rem] sm:h-[2.5rem]" />
            </figure>

            <FaChevronRight className="absolute w-5 h-8 sm:w-5 sm:h-10 -bottom-[1.375rem] right-0 text-[#6DAAFF]" />
          </article>
        </article>

        {/* CARD 2 */}
        <article className="w-[13.1875rem] h-[22.5rem] flex justify-center items-center lg:mt-40">
          <article className="w-full h-[18.75rem] border-[0.3125rem] relative flex 
          items-center justify-center rounded-tl-[1.5625rem] rounded-bl-[1.5625rem] rounded-br-[1.5625rem] rounded-tr-none 
          border-[#FFD36D] p-3 text-center ">
            <p>Get Your <br /> Employability Score</p>

            <div className="absolute w-3 h-[16.5rem] -top-3 bg-white -right-2 rounded-xl"></div>
            <div className="absolute w-2 h-1 -top-1 bg-white -right-1 rounded-xl"></div>
            <div className="absolute w-[3.5px] h-1  bottom-[33px] bg-[#FFD36D] -right-[3.5px] rounded-[100%]"></div>
            

            <figure className="absolute w-[3.125rem] h-[3.125rem] sm:w-[3.75rem] sm:h-[3.75rem] 
            -bottom-8 flex justify-center items-center rounded-md bg-[#FFD36D]">
              <img src={four} alt="" className="w-[2.25rem] h-[2.25rem] sm:w-[2.5rem] sm:h-[2.5rem]" />
            </figure>

            <FaChevronRight className="absolute w-5 h-8 sm:w-5 sm:h-10 -top-[1.375rem] right-0 text-[#FFD36D]" />
          </article>
        </article>

        {/* CARD 3 */}
        <article className="w-[13.1875rem] h-[22.5rem] flex justify-center items-center">
          <article className="w-full h-[18.75rem] border-[0.3125rem] relative flex 
          items-center justify-center rounded-tl-[1.5625rem] rounded-bl-[1.5625rem] rounded-tr-[1.5625rem] rounded-br-none 
          border-[#FF7C87] p-3 text-center ">
            <p>Receive Personalized <br /> Feedback from AI</p>

            <div className="absolute w-3 h-[16.5rem] -bottom-3 bg-white -right-2 rounded-xl"></div>
            <div className="absolute w-2 h-1 -bottom-1 bg-white -right-1 rounded-xl"></div>
            <div className="absolute w-[3.5px] h-1  top-[33px] bg-[#FF7C87] -right-[3.5px] rounded-[100%]"></div>

            <figure className="absolute w-[3.125rem] h-[3.125rem] sm:w-[3.75rem] sm:h-[3.75rem] 
            -top-8 flex justify-center items-center rounded-md bg-[#FF7C87]">
              <img src={two} alt="" className="w-[2.25rem] h-[2.25rem] sm:w-[2.5rem] sm:h-[2.5rem]" />
            </figure>

            <FaChevronRight className="absolute w-5 h-8 sm:w-5 sm:h-10 -bottom-[1.375rem] right-0 text-[#FF7C87]" />
          </article>
        </article>

        {/* CARD 4 */}
        <article className="w-[13.1875rem] h-[22.5rem] flex justify-center items-center lg:mt-40">
          <article className="w-full h-[18.75rem] border-[0.3125rem] relative flex 
          items-center justify-center rounded-tl-[1.5625rem] rounded-bl-[1.5625rem] rounded-br-[1.5625rem] rounded-tr-none 
          border-[#FFD36D] p-3 text-center ">
            <p>Complete Skill- <br /> Building Tasks</p>

            <div className="absolute w-3 h-[16.5rem] -top-3 bg-white -right-2 rounded-xl"></div>
            <div className="absolute w-2 h-1 -top-1 bg-white -right-1 rounded-xl"></div>
             <div className="absolute w-[4px] h-1  bottom-[33px] bg-[#FFD36D] -right-[4px] rounded-[100%]"></div>
            

            <figure className="absolute w-[3.125rem] h-[3.125rem] sm:w-[3.75rem] sm:h-[3.75rem] 
            -bottom-8 flex justify-center items-center rounded-md bg-[#FFD36D]">
              <img src={five} alt="" className="w-[2.25rem] h-[2.25rem] sm:w-[2.5rem] sm:h-[2.5rem]" />
            </figure>

            <FaChevronRight className="absolute w-5 h-8 sm:w-5 sm:h-10 -top-[1.375rem] right-0 text-[#FFD36D]" />
          </article>
        </article>

        {/* CARD 5 */}
        <article className="w-[13.1875rem] h-[22.5rem] flex justify-center items-center">
          <article className="w-full h-[18.75rem] border-[0.3125rem] relative flex 
          items-center justify-center rounded-tl-[1.5625rem] rounded-bl-[1.5625rem] rounded-tr-[1.5625rem] rounded-br-none 
          border-[#6DAAFF] p-3 text-center ">
            <p>Apply to <br /> Jobs</p>

            <div className="absolute w-3 h-[16.5rem] -bottom-3 bg-white -right-2 rounded-xl"></div>
            <div className="absolute w-2 h-1 -bottom-1 bg-white -right-1 rounded-xl"></div>
            <div className="absolute w-[4px] h-1  top-[33px] bg-[#6DAAFF] -right-[4px] rounded-[100%]"></div>
          

            <figure className="absolute w-12.5 h-12.5 sm:w-15 sm:h-15 
            -top-8 flex justify-center items-center rounded-md bg-[#6DAAFF]">
              <img src={three} alt="" className="w-9 h-9 sm:w-10 sm:h-10" />
            </figure>

            <FaChevronRight className="absolute w-5 h-8 sm:w-5 sm:h-10 -bottom-5.5 right-0 text-[#6DAAFF]" />
          </article>
        </article>

      </section>
    </section>
  );
}

export default BuildCareer;
