import React, { useRef, useState } from "react";

import BgShape from "../../../src/assets/images/PortfolioImages/BusinessLeaders/vector.svg";
import Portrait from "../../../src/assets/images/PortfolioImages/BusinessLeaders/women.png";

const leadersData = [
  {
    id: 1,
    name: "Oprah Winfrey",
    role: "American Host And Television Producer",
    quote: "Your resume tells a story. Make sure it's one worth telling.",
    description:
      "Every Role, Skill, And Achievement On Your Resume Is A Piece Of Your Career Story. Make Sure Each Part Shows Who You Are, What You’ve Accomplished, And Where You’re Headed. Focus On The Experiences That Define Your Strengths And The Value You Bring, So It Leaves A Lasting Impression.",
    image: Portrait,
  },
  {
    id: 2,
    name: "Sheryl Sandberg",
    role: "Technology Executive & Author",
    quote: "Your personal brand is your career’s greatest asset.",
    description:
  "A strong resume and personal brand open doors to new opportunities. Highlight your unique perspective, leadership, and impact. Build consistency across your work, online presence, and achievements. Let your brand reflect your values, vision, and long-term career goals.",

    image: Portrait,
  },
  {
    id: 3,
    name: "Indra Nooyi",
    role: "Former CEO, PepsiCo",
    quote: "Your resume should reflect courage, curiosity, and consistency.",
    description:
  "Show how you've taken bold decisions, learned continuously, and delivered impactful results. Recruiters look for patterns of growth, leadership, and consistency—not just job titles.  Highlight cross-functional experience, strategic thinking, and real measurable outcomes. ",

    image: Portrait,
  },
];

const BusinessLeaders = () => {
  const sliderRef = useRef(null);
  const [scrollProgress, setScrollProgress] = useState(0); // 0 – 1

  const handleScroll = (e) => {
    const { scrollLeft, scrollWidth, clientWidth } = e.target;
    const maxScroll = scrollWidth - clientWidth;
    if (maxScroll <= 0) {
      setScrollProgress(0);
      return;
    }
    setScrollProgress(scrollLeft / maxScroll);
  };

  return (
    <section className="relative  bg-white py-16 overflow-hidden">
      <div className="layout mx-auto">
        {/* Heading */}
        <header className="mb-6 text-center md:mb-12">
          <h2
            className="
              font-sans
              font-semibold
              text-[#0056D2]
              text-3xl
              md:text-4xl
              lg:text-5xl
              leading-tight
              md:leading-snug
              lg:leading-snug
              tracking-normal
            "
          >
            Words Of Wisdom From Business Leaders
          </h2>

          <p className="mt-4 font-jost text-xl font-normal text-[#333333] md:text-2xl lg:text-[1.75rem]">
            Insights On The Power Of A Well-Crafted Resume
            And Personal Brand.
          </p>
        </header>

        {/* Slider Wrapper (centered) */}
        <div
          ref={sliderRef}
          onScroll={handleScroll}
          className="
            relative
            lg:h-140
           
            
            mx-auto
            overflow-x-auto
            overflow-y-hidden
            snap-x snap-mandatory
            pb-4
            scroll-smooth
            [scrollbar-width:none]
            [-ms-overflow-style:none]
            [&::-webkit-scrollbar]:hidden
          "
        >
          <div className="flex gap-6 md:gap-8">
            {leadersData.map((leader) => (
              <div key={leader.id} className="snap-center shrink-0 w-full">
                <div className="grid items-center grid-cols-1 gap-8 lg:grid-cols-12">
                  {/* Right side on desktop: Image */}
                  <div className="relative flex justify-center lg:justify-end lg:col-span-4 order-1 lg:order-2">
                    <div className="relative w-64 md:w-80 lg:w-full lg:ml-10">
                      <img
                        src={leader.image}
                        alt={leader.name}
                        className="relative z-20 max-w-full mx-auto object-contain"
                      />
                    </div>
                  </div>

                  {/* Left side on desktop: Two Sections */}
                  <div className="flex flex-col items-center space-y-8 lg:items-start lg:col-span-8 order-2 lg:order-1">
                    {/* Top card */}
                    <div className="w-full px-6 py-6 lg:py-10 lg:w-[864px] text-center bg-[#E0F0FF] rounded-[20px] shadow-sm flex flex-col justify-center">
                      <h2 className="font-jost text-xl md:text-2xl lg:text-3xl font-medium text-[#0056D2]">
                        {leader.name}
                      </h2>
                      <p className="mt-3 font-jost text-[#333333] text-lg md:text-xl lg:text-2xl">
                        {leader.role}
                      </p>
                    </div>

                    {/* Bottom card */}
                    <div className="relative flex items-center justify-center w-full lg:w-[864px] lg:h-[240px] py-8 bg-[#B9DDFF] rounded-2xl">
                      <img
                        src={BgShape}
                        alt="Background Shape"
                        className="absolute top-0 right-0 hidden w-65 lg:block"
                      />

                      <div className="relative z-20 py-4 text-center sm:px-6 lg:px-0 ">
                        <blockquote>
                          <p className="font-jost text-xl font-normal leading-snug  text-[#0056D2] sm:text-2xl md:text-3xl">
                            “{leader.quote}”
                          </p>
                        </blockquote>

                        <p
                          className="
                            mt-3
                            font-jost
                            text-lg
                            md:text-xl
                            text-[#333333]
                            leading-relaxed
                            md:leading-8
                            lg:leading-10
                            px-2
                            sm:px-6
                            lg:px-12
                          "
                        >
                          {leader.description}
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Custom Scrollbar / Progress Bar (like image) */}
        <div className="max-w-5xl mx-auto mt-0 flex justify-center">
          <div className="w-3/8 h-2 rounded-full bg-[#DBEDFF] flex items-center">
            <div
              className="h-2 rounded-full bg-[#0056D2] transition-all duration-300"
              style={{
                width: `${Math.max(scrollProgress * 100, 8)}%`, // keep thumb visible
              }}
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default BusinessLeaders;
