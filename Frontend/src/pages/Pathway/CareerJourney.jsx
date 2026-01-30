import React from "react";

const CareerJourney = () => {
  // JSON DATA
  const steps = [
    {
      bg: "#FEF5DC",
      title: "Build Skills",
      text: "Learn the fundamental skills needed for your career path.",
    },
    {
      bg: "#E0F0FF",
      title: "Certify",
      text: "Get certified to prove your skills and stand out in the job market.",
    },
    {
      bg: "#FFD9DD",
      title: "Apply",
      text: "Put your new skills and certifications to work by applying for jobs.",
    },
  ];

  return (
    <section className="w-full layout mx-auto py-14 md:py-14 lg:py-20">
      <div
        className="flex flex-col md:flex-row 
        items-center md:items-center justify-between 
        gap-4 md:gap-5 lg:gap-16"
      >
        {/* LEFT SIDE */}
        <article className="w-full md:w-[48%] lg:w-[50%] md:pt-0.5 lg:pt-0">
          <h2
            className="font-openSans 
            text-[3rem] md:text-[3.05rem] lg:text-[3.8rem]
            font-semibold
            leading-14 md:leading-[3.6rem] lg:leading-20
            text-[#0056D2] capitalize
            max-w-2xl"
          >
            A Simple, Effective <br /> Career Journey
          </h2>

          <p
            className="mt-4 md:mt-4 lg:mt-6
            text-[1.55rem] md:text-[1.6rem] lg:text-3xl
            leading-[2.3rem] md:leading-[2.45rem] lg:leading-[2.7rem]
            font-jost text-[#333]"
          >
            Start with the basics and progress step-by-step
            to landing your dream job. Our pathway guides
            you through building essential skills, earning
            certifications, and applying to top opportunities
            with confidence.
          </p>
        </article>

        {/* RIGHT SIDE USING MAP */}
        <div className="w-full md:w-[52%] lg:w-[50%] flex flex-col gap-4">
          {steps.map((step, index) => (
            <article
              key={index}
              className="rounded-[1.25rem] p-7 md:p-7 lg:p-8"
              style={{ background: step.bg }}
            >
              <h3 className="font-openSans text-[1.4rem] md:text-[1.45rem] font-semibold text-[#0056D2]">
                {step.title}
              </h3>
              <p className="mt-2 text-[1.15rem] leading-[1.7rem] font-jost text-[#333]">
                {step.text}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default CareerJourney;
