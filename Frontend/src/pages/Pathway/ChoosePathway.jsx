import React, { useState, useEffect } from "react";
import icon1 from "../../assets/icons/choosePathway/icon1.svg";
import icon2 from "../../assets/icons/choosePathway/icon2.svg";
import icon3 from "../../assets/icons/choosePathway/icon3.svg";
import icon4 from "../../assets/icons/choosePathway/icon4.svg";

export default function ChoosePathway() {
  const pathway = [
    {
      icon: icon1,
      role: "Skill-Building Support",
      description:
        "Access a curated set of resources, tutorials, and practice tasks tailored to help you strengthen core industry skills and stay competitive.",
    },
    {
      icon: icon2,
      role: "Portfolio Development",
      description:
        "Create a standout portfolio with guidance on structuring, showcasing projects, and highlighting skills that align with your career goals.",
    },
    {
      icon: icon4,
      role: "Certification Guidance",
      description:
        "Navigate available certification programs that will boost your credibility, from beginner to advanced industry-recognized credentials.",
    },
    {
      icon: icon3,
      role: "Job Connection Assistance",
      description:
        "Receive support in connecting with relevant job opportunities through recommendations, recruiter networking, and more.",
    },
  ];

  const [isMobile, setIsMobile] = useState(false);

  // useEffect to detect screen width
  useEffect(() => {
    const handleResize = () => {
      setIsMobile(window.innerWidth < 768);
    };

    handleResize(); // run initially
    window.addEventListener("resize", handleResize);

    return () => window.removeEventListener("resize", handleResize);
  }, []);

  const displayedPath = isMobile ? pathway : pathway;

  return (
    <div className="w-full flex flex-col items-center py-12">
      <h2 className="text-center text-[#0056D2] text-3xl sm:text-5xl font-semibold mb-10">
        Why Choose Our Pathways?
      </h2>

      {/* Slider for small screens */}

      <div className="flex md:hidden overflow-x-auto gap-4 w-full snap-x snap-mandatory scroll-smooth pb-8 px-4">
        {displayedPath.map((path, index) => (
        <div
          key={index}
          className="shrink-0 w-[90%]  rounded-2xl 
        bg-white border  border-gray-200 shadow-[0_0_12px_rgba(0,0,0,0.1)]
          transition-all duration-300 p-6 snap-center flex flex-col gap-4"
        >
          <div className="flex items-center gap-4">
            <div className="p-4 rounded-xl">
              <img src={path.icon} alt="icon" className="w-14 h-14" />
            </div>
            <h3 className="text-xl font-semibold text-[#0056D2]">
              {path.role}
            </h3>
          </div>

          <p className="leading-relaxed">{path.description}</p>
        </div>
  ))}
</div>



      {/* Grid for larger screens */}

      <div className="hidden md:grid grid-cols-2 gap-6 w-[95%] lg:w-[85%] xl:w-[65%] capitalize">
        {pathway.map((path, index) => (
          <div
            key={index}
            className="bg-white border  border-gray-200 shadow-[0_0_12px_rgba(0,0,0,0.1)] rounded-2xl
             p-6 flex flex-col gap-2 transition-all duration-300 hover:shadow-lg"
          >
            <div className="flex items-center ">
              <div className=" p-4 rounded-xl">
                <img src={path.icon} alt="icon" className="w-14 h-14 " />
              </div>
              <h3 className="text-2xl font-semibold text-[#0056D2]">{path.role}</h3>
            </div>
            <p className="leading-relaxed ">{path.description}</p>
          </div>
        ))}
      </div>
    </div>
  );
}