import React from "react";
import Groupideal from "../../assets/icons/Groupideal.png";

const IdealPathway = () => {
  return (
    <>
      {/*  ORIGINAL DESKTOP SECTION (semantic added) */}
      <section className=" layout relative overflow-hidden rounded-[1.25rem] hidden lg:block items-center ">
        <article className="w-full h-82.25 flex justify-between items-center px-10 bg-[#FEF5DC] rounded-[1.25rem]">

          <header className="ml-10">

            <p className="font-semibold font-[Open Sans] text-[2.375rem] text-[#0056D2]">
              Not Sure Where To Start? <br /> Discover The Path That <br /> Aligns With Your Goals.
            </p>

            <button className="font-[Jost] text-[1.125rem] bg-[#0056D2] mt-3 text-white w-57.5 h-14 rounded-[0.875rem]">
              Find My Ideal Pathway
            </button>
          </header>

          <figure>
            <img src={Groupideal} alt="" className="items-center w-121.5 mr-20 -mt-7" />
          </figure>

        </article>
      </section>

      {/*  NEW RESPONSIVE SECTION (semantic added) */}
      <section className="bg-white py-10 px-4 relative overflow-hidden rounded-[1.25rem] flex flex-col items-center gap-6 lg:hidden">
        <article className="w-full bg-[#FEF5DC] flex flex-col items-center text-center p-6 rounded-[1.25rem]">

          <header>
            <p className="font-semibold font-[Open Sans] text-[#0056D2] text-[1.6rem] sm:text-[2rem]">
              Not Sure Where To Start? <br /> Discover The Path That <br /> Aligns With Your Goals.
            </p>
          </header>

          <button className="font-[Jost] text-[1rem] bg-[#0056D2] mt-3 text-white w-48 h-12 rounded-[0.875rem]">
            Find My Ideal Pathway
          </button>

          <figure>
            <img src={Groupideal} alt="" className="w-[16rem] sm:w-88 mt-4" />
          </figure>

        </article>
      </section>
    </>
  );
};

export default IdealPathway;
