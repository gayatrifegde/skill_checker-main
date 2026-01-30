import React, { useState } from "react";
import SearchIcon from "../../assets/icons/search.svg";
import CloseIcon from "../../assets/icons/close.svg";

const jobData = {
  "Software Development": [
    "Frontend Developer",
    "Backend Developer",
    "Full Stack Developer",
    "React Developer",
    "Python Developer",
    "Java Developer",
  ],
  "Project Management": [
    "Project Manager",
    "Scrum Master",
    "Program Coordinator",
  ],
  "Data & Analytics": ["Data Analyst", "Data Scientist", "Business Analyst"],
  "Sales & Business Development": [
    "Sales Executive",
    "Business Development Manager",
    "Account Manager",
  ],
  "Creative & Design": [
    "Graphic Designer",
    "UI/UX Designer",
    "Art Director",
    "Motion Graphics Designer",
    "Product Designer",
    "Brand Designer",
    "Illustrator",
    "Visual Designer",
    "Creative Director",
    "3D Designer",
    "Interior Designer",
    "Advertising Designer",
  ],
};

const PerfectRole = () => {
  const [selectedCategory, setSelectedCategory] = useState("");
  const [searchValue, setSearchValue] = useState(""); // 🔥 new state

  const handleCategoryClick = (category) => {
    setSelectedCategory(category);
    setSearchValue(category); // 🔥 search box मध्ये category दाखवतो
  };

  return (
    <div className="w-full flex flex-col items-center px-4 sm:px-6 lg:px-20 mt-10 mb-5">
      {/* Heading */}
      <h1 className="text-center text-[#0056D2] text-3xl sm:text-4xl md:text-5xl lg:text-7xl font-semibold  lg:mb-23 sm:mb-15 mb-10">
        Find Your Perfect Role
      </h1>

      {/* Search Box */}  
      <div className="w-full  max-w-3xl  font-jost relative">
        <div className="absolute left-3 top-1/2 -translate-y-1/2 flex items-center gap-1 pointer-events-none">
  <img
    src={SearchIcon}
    alt="search"
    className="w-5 h-5  opacity-70 invert brightness-150"
  />
  </div> 
  <input
    type="text"
    placeholder="Search For Job Categories"
    value={searchValue}
    onChange={(e) => setSearchValue(e.target.value)}
    className="w-full border border-[#0056D2] rounded-lg px-4 py-2 pr-10 pl-10 "
  />

  {/* Search SVG Left */}
  

  {searchValue && (
    <button
      onClick={() => setSearchValue("")}
      className="absolute right-3 top-1/2 -translate-y-1/2"
    >
      <img src={CloseIcon} alt="clear" className="w-5 h-5 opacity-70 hover:opacity-100 invert brightness-150 " />
    </button>
  )}
</div>

      {/* Category Buttons */}
      <div
        className={`flex flex-wrap justify-center gap-3 mt-9 max-w-3xl font-jost`}
      >
        {Object.keys(jobData).map((category) => (
          <button
            key={category}
            onClick={() => handleCategoryClick(category)} //🔥 updated
            className={`
              w-auto px-7 py-2 border text-xl rounded-xl 
              whitespace-nowrap text-center transition
              ${
                selectedCategory === category
                  ? "bg-[#0056D2] text-white border-[#0056D2]"
                  : "text-[#0056D2] border-[#0056D2] hover:bg-blue-100"
              }
              ${selectedCategory && selectedCategory !== category ? "" : ""}  
            `}
          >
            {category}
          </button>
        ))}
      </div>

      {/* Sub Roles Section */}
      {selectedCategory && (
        <div className="w-full max-w-4xl mt-8 font-jost">
          {/* <h2 className="text-center text-xl font-semibold text-gray-800 mb-4 font-jost">
            {selectedCategory}
          </h2> */}

          <div className="grid grid-cols-2 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {jobData[selectedCategory].map((role, index) => (
              <div
                key={index}
                className="bg-white rounded-xl p-9 text-center text-[#111111] font-medium 
                shadow-[0_0_12px_rgba(0,0,0,0.1)] hover:shadow-[0_0_20px_rgba(0,0,0,0.15)]
                transition-all duration-300"
              >
                {role}
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default PerfectRole;
