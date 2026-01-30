import React from "react";
import AmazonLogo from "../../assets/logos/Innovationlogos/amazon.svg";
import GitHubLogo from "../../assets/logos/Innovationlogos/github.svg";
import AdobeLogo from "../../assets/logos/Innovationlogos/adobe.svg";
import UpworkLogo from "../../assets/logos/Innovationlogos/upwork.svg";
import MediumLogo from "../../assets/logos/Innovationlogos/medium.svg";
import ZoomLogo from "../../assets/logos/Innovationlogos/zoom.svg";

const logos = [
  { src: AmazonLogo, alt: "Amazon" },
  { src: GitHubLogo, alt: "GitHub" },
  { src: AdobeLogo, alt: "Adobe" },
  { src: UpworkLogo, alt: "Upwork" },
  { src: MediumLogo, alt: "Medium" },
  { src: ZoomLogo, alt: "Zoom" },
];

const FeaturedCompanies = () => {
  return (
    <section className="w-full flex flex-col items-center py-20 relative">
      
      <header className="text-center mb-[50px]">
        <h2 className="font-openSans font-semibold text-[#0056D2] text-4xl md:text-5xl lg:text-[60px] leading-tight capitalize">
          Featured Companies in Innovation
        </h2>
      </header>

      <div className="flex flex-wrap justify-center items-center gap-[50px] w-[90%] md:w-[85%]">
        {logos.map((logo, index) => (
          <figure key={index} className="flex justify-center items-center">
            <img
              src={logo.src}
              alt={logo.alt}
              className="h-10 md:h-12 lg:h-14 object-contain"
            />
          </figure>
        ))}
      </div>

    </section>
  );
};

export default FeaturedCompanies;
