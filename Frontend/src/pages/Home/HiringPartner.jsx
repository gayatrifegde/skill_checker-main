import React from "react";
import AmazonLogo from "../../assets/logos/HiringPartnerLogos/amazon.svg";
import GitHubLogo from "../../assets/logos/HiringPartnerLogos/github.svg";
import AdobeLogo from "../../assets/logos/HiringPartnerLogos/adobe.svg";
import UpworkLogo from "../../assets/logos/HiringPartnerLogos/upwork.svg";
import MediumLogo from "../../assets/logos/HiringPartnerLogos/medium.svg";

const partners = [
  { key: "amazon", name: "Amazon", src: AmazonLogo },
  { key: "github", name: "GitHub", src: GitHubLogo },
  { key: "adobe", name: "Adobe", src: AdobeLogo },
  { key: "upwork", name: "Upwork", src: UpworkLogo },
  { key: "medium", name: "Medium", src: MediumLogo },
];

export default function HiringPartner() {
  return (
    <section className="w-layout sm:w-[95%] mx-auto flex justify-center mt-[100px] px-4 font-jost relative z-10">
      <div className="relative w-full border-[3px] border-[#0056D2] rounded-2xl bg-white flex flex-col md:flex-row justify-between items-center p-6 sm:p-6 lg:p-8 z-20">
        <header className="text-center md:text-left mb-4 md:mb-0">
          <h3 className="text-[#2E74E6] font-jost font-semibold text-3xl sm:text-4xl md:text-5xl capitalize leading-none">
            Hiring Partners
          </h3>
        </header>

        <div className="flex flex-wrap justify-center md:justify-start items-center gap-10 md:gap-14 mt-2 md:mt-0">
          {partners.map((partner) => (
            <figure key={partner.key} className="flex justify-center items-center">
              <img
                src={partner.src}  
                alt={`${partner.name} logo`}
                className="object-contain w-20 sm:w-24 md:w-28 lg:w-32 h-16 sm:h-20 md:h-24 lg:h-28 transition-transform duration-300 hover:scale-105"
              />
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
