import React from "react";
import davidImg from "../../assets/images/OpenedDoors/Frame 191.png";
import rohanImg from "../../assets/images/OpenedDoors/Frame 192.png";

const employabilityStories = [
  {
    id: 1,
    name: "David L.",
    role: "Junior Graphic Designer",
    feedback:(
    <>
      The employability score was like having a roadmap to success. It helped me identify exactly <br />where to focus my efforts and boosted my confidence in applying for jobs.
    </>
    ),
    avatar: rohanImg,
    
  },
  {
    id: 2,
    name: "Rohan D.",
    role: "Aspiring Software Engineer",
    feedback:(
      <>
       I loved how the employability score highlighted my strengths while also showing areas to <br/>work on. It made my career goals seem achievable and within reach.
      </>
    ),
    avatar: davidImg,
  },
];

const OpenedDoors = () => {
  return (
    <section className="py-12 bg-white text-center">
      <div className="text-center px-4">
        <h1 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-semibold text-[#1967d2] mb-9">
          How The Employability Score Opened Doors
        </h1>

        <h2 className="text-[#333333] font-jost text-base sm:text-lg md:text-xl lg:text-[1.6rem] mb-18 leading-relaxed">
          Discover How Job Seekers Improved Their Readiness And Landed Top
          Roles.
        </h2>
      </div>

      <div className="flex flex-col gap-4 layout">
        {employabilityStories.map((story) => (
          <div
            key={story.id}
            className="bg-white border border-gray-200 shadow-md rounded-2xl p-6 flex flex-col sm:flex-row items-center sm:items-start gap-4"
          >
            <img
              src={story.avatar}
              alt={story.name}
              className="h-20 w-20 sm:h-29 sm:w-28 object-cover rounded-none font-jost"
            />
            <div className="text-center sm:text-left sm:pl-5">
              <p
                className="text-[#333333] mb-4 font-jost 
                 text-sm sm:text-base md:text-lg lg:text-2xl leading-relaxed"
              >
                {story.feedback}
              </p>
              <p className="text-[#1967d2] font-bold font-jost text-sm sm:text-base md:text-xl mb-4">
                {story.name},{" "}
                <span className="font-bold text-[#1967d2]">{story.role}</span>
              </p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default OpenedDoors;
