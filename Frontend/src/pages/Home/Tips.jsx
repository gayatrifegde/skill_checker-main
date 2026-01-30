import React from "react";

// Replace these paths if your images are elsewhere in your project
import HeroPerson from "../../../src/assets/images/HomeBannerImages/Tips/HeroPerson.png";
import DecorLeft from "../../../src/assets/images/HomeBannerImages/Tips/Group 39931 (1).svg";

const NewsletterPanel = () => {
  return (
    <section
      className="relative mt-10 mb-8 sm:mb-10 lg:mb-12 md:mb-1 md:mt-1"
      aria-label="newsletter panel wrapper"
    >
      {/* Outer container - keep 120px margins on lg, center on smaller */}
      <div className="mx-auto px-4 sm:px-6 lg:px-8 flex flex-col justify-center lg:ml-[120px] lg:mr-[120px] ">
        {/* Card container: responsive width & height so tablet works well */}
        <div
          className="
            relative rounded-[20px] overflow-visible bg-[#eaf6ff] md:bg-[#e6f2ff]
            p-6 sm:p-8 md:p-8 lg:p-12
            flex flex-col md:flex-row justify-center items-center
            max-w-[1200px] w-full md:h-[420px] lg:h-[457px]
            min-h-[360px] md:min-h-0
            pb-12 md:pb-0
          "
          role="region"
          aria-label="Subscribe newsletter"
        >
          {/* Decorative left shape */}
          <img
            src={DecorLeft}
            alt="Decorative background shape"
            aria-hidden="true"
            className="
              absolute left-0 top-0 pointer-events-none
              w-44 sm:w-90 md:w-[300px] lg:w-[360px]
              h-auto md:ml-[15px] lg:ml-[0px] 
              -translate-x-6 translate-x-0 sm:translate-x-0 md:-translate-x-4 lg:translate-x-0
              opacity-80 sm:opacity-90
              object-contain
              transition-all duration-300
            "
            style={{ transformOrigin: "left top]]" }}
          />

          {/* Desktop/Tablet absolute hero (unchanged) */}
          <img
            src={HeroPerson}
            alt="Person using phone"
            aria-hidden="true"
            className="
              hidden md:block
              absolute right-0 top-0 pointer-events-none object-contain
              md:w-[300px] md:h-[380px]
              lg:w-[416px] lg:h-[500px]
              md:mt-9 lg:mt-0
              opacity-100
              transition-all duration-300
            "
            style={{ transformOrigin: "right top" }}
          />

          {/* Main content */}
          <div className="relative z-10 flex flex-col-reverse md:flex-row items-center gap-6 md:gap-10 w-full h-full">
            {/* Left: text + form */}
            <div className="w-full md:w-2/3 flex flex-col md:text-left py-4 md:py-0 px-2 sm:px-4">
              {/* <h2
                className="
                  text-[1.25rem] sm:text-xl md:text-4xl lg:text-5xl
                  font-normal text-[#0056D2] mb-4
                  leading-[34px] sm:leading-[42px] md:leading-[50px] lg:leading-[60px]
                  font-[Open_Sans] text-center md:text-left
                "
              >
                Get Ahead In Your Career With These{" "}
                Weekly Tips!
              </h2> */}

<h2
  className="
    text-[1.75rem] sm:text-xl md:text-4xl lg:text-[2.625rem]
    font-normal text-[#0056D2] mb-[1.875rem] lg:mt-[-7rem]
    leading-[38px] sm:leading-[42px] md:leading-[50px] lg:leading-[60px]
    font-[Open_Sans] text-center md:text-left
  "
>
  Get Ahead In Your Career With These Weekly Tips!
</h2>

              <p
                className="
                  text-[0.900rem] sm:text-base md:text-xl lg:text-[1.5rem]
                  font-normal text-[#333333] lg:leading-[1.960rem]
                  max-w-4xl mx-auto md:mx-0 mb-6 lg:mb-[2rem]
                  font-[Jost] text-center md:text-left
                "
              >
                Unlock insider tips from career coaches and industry experts every week.
                Improve your resume, ace your interviews, and navigate career transitions
                with ease!
              </p>

              {/* Email form */}
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  const email = e.currentTarget.email?.value;
                  console.log("subscribe", email);
                }}
                className="flex flex-col sm:flex-row items-center sm:items-stretch gap-3 sm:gap-4 justify-center md:justify-start mb-6 sm:mb-8 lg:mb-0 w-full"
              >
                <label htmlFor="newsletter-email" className="sr-only">
                  Enter your email
                </label>

                {/* MOBILE-ONLY hero image — shown BEFORE the email input on mobile, hidden on md+ */}
                <img
                  src={HeroPerson}
                  alt="Person using phone"
                  aria-hidden="true"
                  className="block md:hidden mx-auto mb-4 w-[140px] sm:w-[160px] h-auto object-contain"
                />

                {/* input: allow it to grow when in row layout so button sits to the right */}
                <input
                  id="newsletter-email"
                  name="email"
                  type="email"
                  required
                  placeholder="Enter your Email ID"
                  className="
                    w-full
                    sm:flex-1 sm:w-auto sm:max-w-none
                    h-[46px] sm:h-[52px] md:h-[35px] lg:h-[48px]
                    border border-[#333333] rounded-[14px]
                    px-4
                    text-[15px] sm:text-[18px] md:text-[15px] lg:text-[18px]
                    font-normal text-black font-[Jost]
                    focus:outline-none focus:ring-2 focus:ring-[#cfe4ff]
                    bg-white transition-all duration-200
                  "
                />

                {/* button: fixed width on small+ screens so it aligns nicely to the right of input */}
                <button
                  type="submit"
                  className="
                    inline-flex items-center justify-center
                    w-full sm:w-[216px] md:w-[190px] lg:w-[216px]
                    h-[48px] sm:h-[54px] md:h-[35px] lg:h-[48px]
                    rounded-[14px]
                    bg-[#0056D2] hover:bg-[#0046b2]
                    text-white
                    text-[16px] sm:text-[20px] md:text-[16px] lg:text-[22px] xl:text-[24px]
                    font-[Jost] font-normal
                    shadow-sm transition-all duration-200
                  "
                >
                  Subscribe Now
                </button>
              </form>
            </div>

            {/* Right spacer (for layout balance) */}
            <div className="hidden md:block md:w-1/3" aria-hidden />
          </div>
        </div>
      </div>
    </section>
  );
};

export default NewsletterPanel;