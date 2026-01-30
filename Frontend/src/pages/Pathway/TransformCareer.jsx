import React, { useState, useEffect } from "react";
import TransformCareerImage from "../../assets/images/TransformCareer/TransformCareer.png";
import img2 from "../../assets/images/TransformCareer/img2.webp";
import img3 from "../../assets/images/TransformCareer/img3.webp";
import img4 from "../../assets/images/TransformCareer/img4.webp";

const TransformCareer = () => {
  const testimonials = [
    {
      id: 1,
      name: "Megha Patel",
      role: "Junior UX Designer at Innovatech",
      testimony:
        "Pathways guided me step-by-step through the process of building my portfolio, and it made all the difference in landing my first design job. I couldn't have done it without their help!",
      image: TransformCareerImage,
    },
    {
      id: 2,
      name: "John Doe",
      role: "Frontend Developer at TechCorp",
      testimony:
        "The program gave me practical projects that I could showcase in my portfolio. It completely changed the way I approach coding challenges.I couldn't have done it without their help!",
      image: img2,
    },
    {
      id: 3,
      name: "Harry Lee",
      role: "Product Designer at Creatix",
      testimony:
        "I learned not just design, but also how to think strategically about products. My confidence has skyrocketed since joining Pathways.I couldn't have done it without their help!",
      image: img3,
    },
    {
      id: 4,
      name: "Lexi Kim",
      role: "Data Analyst at DataWorks",
      testimony:
        "Thanks to Pathways, I mastered data visualization and analytics tools. I was able to secure a job in a top analytics firm within months.",
      image: img4,
    },
  ];

  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % testimonials.length);
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  return (
    <section className="w-full bg-white py-12 lg:py-16">
      <div className="layout">
        {/* Heading */}
        <header className="mb-8 sm:mb-10 md:mb-12">
          <h2 className="text-[#0056D2] text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-semibold text-center">
            See How Pathways Transformed Careers
          </h2>
        </header>

        {/* Cards */}
        <div className="flex flex-col md:flex-row gap-6 md:gap-8 lg:gap-10">
          {/* LEFT IMAGE CARD */}
          <figure className="w-full md:w-1/3 flex">
            <div className="w-full aspect-square md:h-full bg-[#D4E7F7] rounded-3xl overflow-hidden flex-1">
              <img
                src={testimonials[activeIndex].image}
                alt={testimonials[activeIndex].name}
                className="w-full h-full object-cover"
              />
            </div>
          </figure>

          {/* RIGHT CARD */}
          <article className="w-full md:w-2/3 flex flex-col">
            <div className="bg-white rounded-3xl shadow-lg border border-gray-100 flex-1 flex flex-col justify-between min-h-[300px] p-6 sm:p-8 md:p-10 lg:p-12">
              <header>
                <h3 className="text-[#0056D2] text-2xl sm:text-3xl md:text-4xl font-semibold">
                  {testimonials[activeIndex].name}
                </h3>
              </header>

              <blockquote className="text-[#333333] text-lg sm:text-xl md:text-3xl leading-relaxed my-6 md:my-8 flex-1">
                {testimonials[activeIndex].testimony}
              </blockquote>

              <footer>
                <p className="text-[#333333] text-xl sm:text-lg md:text-2xl font-medium pb-8">
                  {testimonials[activeIndex].role}
                </p>
              </footer>
            </div>
          </article>
        </div>

        {/* Progress Line */}
        <div className="flex justify-start md:justify-end mt-6 overflow-hidden">
          <div className="relative w-full md:w-2/3 h-2">
            <div className="absolute top-0 left-0 w-full h-2 bg-gray-300 rounded-full"></div>
            <div
              className="absolute top-0 left-0 h-2 bg-[#0056D2] rounded-full transition-all duration-500"
              style={{
                width: `${((activeIndex + 1) / testimonials.length) * 100}%`,
              }}
            ></div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default TransformCareer;