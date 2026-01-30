import React from "react";

const PortfolioHero = () => {
  return (
    <section className="w-full layout mx-auto mt-40 font-[Jost,sans-serif]">
      <div
        className="
          bg-[#E0F0FF]
          rounded-2xl
          flex flex-col items-center justify-center text-center
          relative
          h-auto
          sm:h-56
          md:h-60
          lg:h-52
          px-4 sm:px-6 md:px-8
          py-6 md:py-8
        "
      >
        {/* 🔹 Main Heading */}
        <h1
          className="
            text-[#0056D2]
            font-semibold
            capitalize
            text-center
            leading-tight
            md:leading-[4.5rem]
            lg:leading-[5rem]
            text-[1.4rem]
            sm:text-[1.75rem]
            md:text-[2.1rem]
            lg:text-[2.4rem]
            max-w-xs
            sm:max-w-2xl
            md:max-w-3xl
            lg:max-w-4xl
          "
        >
          Create a Winning Portfolio with Key Elements
        </h1>

        {/* 🔸 Subtext */}
        <p
          className="
            text-[#333333]
            font-normal
            capitalize
            text-center
            mt-3
            leading-snug
            md:leading-[2rem]
            lg:leading-[2.1rem]
            text-[0.9rem]
            sm:text-[1rem]
            md:text-[1.2rem]
            lg:text-[1.3rem]
            max-w-sm
            sm:max-w-xl
            md:max-w-2xl
            lg:max-w-3xl
          "
        >
          Your portfolio is more than a collection of work—it’s your professional story.
          <br />
          Here’s what you need to make an impact.
        </p>
      </div>
    </section>
  );
};

export default PortfolioHero;
