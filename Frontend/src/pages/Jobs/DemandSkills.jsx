import React from "react";
import database from "../../assets/icons/database.png";
import pen_tool from "../../assets/icons/pen-tool.png";
import security from "../../assets/icons/security.png"
import bubble_chat from "../../assets/icons/bubble_chat.png"
import developer from "../../assets/icons/developer.png"
import artificial_intelligence from "../../assets/icons/artificial_intelligence.png"
import list_setting from "../../assets/icons/list_setting.png"
import marketing from "../../assets/icons/marketing.png"

const DemandSkills = () => {

  const skills = [
    {
      name: "Data Analysis",
      bg1: "#E0F0FF",
      bg: "#B9DDFF",
      img: database
    },
    {
      name: "UI/UX Design",
      bg1: "#FFD9DD",
      bg: "#FFA7AF",
      img: pen_tool
    },
    {
      name: "Digital Marketing",
      bg1: "#FEF5DC",
      bg: "#FFEDC2",
      img: marketing
    },
    {
      name: "Cybersecurity",
      bg1: "#E0F0FF",
      bg: "#B9DDFF",
      img: security
    },
    {
      name: "Project Management",
      bg1: "#E0F0FF",
      bg: "#B9DDFF",
      img: list_setting
    },
    {
      name: "Software Development",
      bg1: "#FFD9DD",
      bg: "#FFA7AF",
      img: artificial_intelligence
    },
    {
      name: "Communication",
      bg1: "#FEF5DC",
      bg: "#FFEDC2",
      img: bubble_chat
    },
    {
      name: "Machine Learning & AI",
      bg1: "#E0F0FF",
      bg: "#B9DDFF",
      img: developer
    }
  ];

  return (
    <section className="layout  py-[5rem] relative overflow-hidden ">

      {/* ---------------------- Desktop ---------------------- */}
      <div className="hidden lg:block">
        <header className=" mx-auto ">
          <h2 className="text-[3.75rem] font-semibold text-center text-[#0056D2]">
            In-Demand Skills for Top Jobs
          </h2>
        </header>

        <ul className="grid grid-cols-2 gap-x-8 gap-y-8 my-18  ">
          {skills.map((skill, index) => (
            <li key={index}>
              <article
                className="w-160.25 h-32 flex justify-center items-center gap-5 rounded-[1.25rem]"
                style={{ backgroundColor: skill.bg1 }}
              >
                <figure
                  className="w-18 h-18 rounded-[0.75rem] relative"
                  style={{ backgroundColor: skill.bg }}
                >
                  <img
                    src={skill.img}
                    alt=""
                    className="absolute w-[2.5rem] mt-[1rem] ml-[1rem]"
                  />
                </figure>

                <figcaption className="w-[16.938rem]">
                  <h3 className="w-[16.938rem] text-[1.6rem] font-Jost font-semibold">
                    {skill.name}
                  </h3>
                </figcaption>
              </article>
            </li>
          ))}
        </ul>
      </div>

      {/* ---------------------- Tablet ---------------------- */}
      <div className="hidden sm:block lg:hidden">
        <header className="layout mx-auto">
          <h2 className="text-[2.3rem] font-semibold text-center text-[#0056D2]">
            In-Demand Skills For Top Jobs
          </h2>
        </header>

        <ul className="grid grid-cols-2 gap-x-[2rem] gap-y-[1.5rem] mt-[3rem] layout mx-auto">
          {skills.map((skill, index) => (
            <li key={index}>
              <article
                className="w-[17.5rem] h-[4.5rem] flex items-center gap-[1rem] rounded-2xl px-[1.25rem]"
                style={{ backgroundColor: skill.bg1 }}
              >
                <figure
                  className="w-[3.2rem] h-[3.2rem] rounded-[0.6rem] relative"
                  style={{ backgroundColor: skill.bg }}
                >
                  <img
                    src={skill.img}
                    alt=""
                    className="absolute top-[0.75rem] left-[0.75rem]"
                  />
                </figure>

                <figcaption>
                  <h3 className="text-[1.2rem] font-[Jost]">
                    {skill.name}
                  </h3>
                </figcaption>
              </article>
            </li>
          ))}
        </ul>
      </div>

      {/* ---------------------- Mobile ---------------------- */}
      <div className="sm:hidden layout">
        <header>
          <h2 className="text-[1.65rem] font-semibold text-center text-[#0056D2]">
            In-Demand Skills for Top Jobs
          </h2>
        </header>

        <ul className="grid grid-cols-1 gap-[1rem] mt-[2.5rem] px-[1rem]">
          {skills.map((skill, index) => (
            <li key={index}>
              <article
                className="layout h-[5.938rem] flex items-center gap-[1rem] rounded-[1rem] px-[1.25rem]"
                style={{ backgroundColor: skill.bg1 }}
              >
                <figure
                  className="w-[3.125rem] h-[3.125rem] rounded-[0.625rem] relative"
                  style={{ backgroundColor: skill.bg }}
                >
                  <img
                    src={skill.img}
                    alt=""
                    className="absolute mt-[0.75rem] ml-[0.75rem]"
                  />
                </figure>

                <figcaption>
                  <h3 className="text-[1.125rem] font-[Jost]">{skill.name}</h3>
                </figcaption>
              </article>
            </li>
          ))}
        </ul>
      </div>

    </section>
  );
};

export default DemandSkills;
