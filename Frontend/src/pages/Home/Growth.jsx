// import React from "react";
// import Ellipse from "../../assets/images/advice/Ellipse.png";
// import Ellipse1 from "../../assets/images/advice/Ellipse1.png";
// import Ellipse2 from "../../assets/images/advice/Ellipse2.png";

// export default function Growth() {
//   return (
//     <section className="flex justify-center items-center py-20 px-6 bg-white">
      
//       {/* === LAYOUT WRAPPER (same as Communication) === */}
//       <div className="layout w-full grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-14">

//         {/* ==== LEFT MAIN CARD ==== */}
//         <div className="relative bg-[#FFF5CC] rounded-2xl shadow-lg overflow-hidden flex flex-col justify-center items-start px-8 md:px-12 py-10">

//           {/* Background Ellipse */}
//           <img
//             src={Ellipse}
//             alt="Yellow background circle"
//             className="absolute top-0 lg:top-[-210px] left-1/2 -translate-x-1/2 lg:w-[700px] lg:h-[700px] md:w-[800px] opacity-200 object-contain pointer-events-none"
//           />

//           <div className="relative z-10 space-y-8">
//             <h2 className="text-[#333333] font-sans text-3xl md:text-5xl lg:text-6xl leading-tight font-normal">
//               AI-Driven Portfolio
//               <br />
//               Analysis And
//               <br />
//               Employability Scoring
//             </h2>

//             <button className="bg-[#0056D2] text-white text-lg md:text-xl font-medium py-4 px-6 rounded-md hover:bg-[#0043A7] shadow-md transition-all">
//               Get My Employability Score
//             </button>
//           </div>
//         </div>

//         {/* ==== RIGHT SIDE CARDS ==== */}
//         <div className="flex flex-col justify-between gap-10">

//           {/* --- Blue Card --- */}
//           <div className="relative bg-[#E6F0FF] rounded-2xl shadow-lg overflow-hidden flex flex-col sm:flex-row justify-between items-start sm:items-center h-auto sm:h-[245px] px-8 md:px-10 py-8">

//             <img
//               src={Ellipse1}
//               alt="Blue ellipse"
//               className="absolute top-[-30px] right-[-60px] lg:w-[320px] md:w-[400px] h-auto object-contain opacity-90 pointer-events-none"
//             />

//             <div className="relative z-10 mb-4 sm:mb-0">
//               <h3 className="text-[#333333] font-sans text-2xl md:text-3xl lg:text-4xl leading-[120%] font-normal">
//                 Resume Tips And
//                 <br />
//                 Feedback To Improve
//                 <br />
//                 Chances Of Getting Hired
//               </h3>
//             </div>

//             <button className="relative z-10 bg-[#0056D2] text-white text-base md:text-lg py-3 px-6 rounded-md hover:bg-[#0043A7] transition-all shadow-md">
//               Improve My Resume
//             </button>
//           </div>

//           {/* --- Pink Card --- */}
//           <div className="relative bg-[#FFE6E6] rounded-2xl shadow-lg overflow-hidden flex flex-col sm:flex-row justify-between items-start sm:items-center h-auto sm:h-[245px] px-8 md:px-10 py-8">

//             <img
//               src={Ellipse2}
//               alt="Pink ellipse"
//               className="absolute bottom-[-60px] left-[90px] md:ml-[-20px] sm:ml-[20px] md:w-[600px] lg:w-[420px] h-auto object-contain opacity-90 pointer-events-none"
//             />

//             <div className="relative z-10 mb-4 sm:mb-0">
//               <h3 className="text-[#333333] font-sans text-2xl md:text-3xl lg:text-4xl leading-[120%] font-normal">
//                 Skill-Building Tasks
//                 <br />
//                 And Personalized
//                 <br />
//                 Career Recommendations
//               </h3>
//             </div>

//             <button className="relative z-10 bg-[#0056D2] text-white text-base md:text-lg py-3 px-6 rounded-md hover:bg-[#0043A7] transition-all shadow-md">
//               Enhance My Skills
//             </button>
//           </div>

//         </div>

//       </div>
//     </section>
//   );
// }

import React from "react";
import Ellipse from "../../assets/images/advice/Ellipse.png";
import Ellipse1 from "../../assets/images/advice/Ellipse1.png";
import Ellipse2 from "../../assets/images/advice/Ellipse2.png";

export default function Growth() {
  return (
    <section className="flex justify-center items-center py-20 px-6 bg-white">
      <div className="w-full max-w-[95%] lg:max-w-[90%] grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-14">
        
        {/* ==== LEFT MAIN CARD ==== */}
        <div className="relative bg-[#FFF5CC] rounded-2xl shadow-lg overflow-hidden flex flex-col justify-center items-start px-8 md:px-12 py-10 ">
          {/* Background Image */}
          <img
            src={Ellipse}
            alt="Yellow background circle"
            className="absolute top-0 lg:top-[-210px] left-1/2 -translate-x-1/2 lg:w-[700px] lg:h-[700px] md:w-[800px] opacity-200 object-contain pointer-events-none"
          />

          {/* Content */}
          <div className="relative z-10 space-y-8">
            <h2 className="text-[#333333] font-sans text-3xl md:text-5xl lg:text-6xl leading-tight font-normal">
              AI-Driven Portfolio
              <br />
              Analysis And
              <br />
              Employability Scoring
            </h2>
            <button className="bg-[#0056D2] text-white text-lg md:text-xl font-medium py-4 px-6 rounded-[14px] hover:bg-[#0043A7] shadow-md transition-all">
              Get My Employability Score
            </button>
          </div>
        </div>

        {/* ==== RIGHT CARDS ==== */}
        <div className="flex flex-col justify-between gap-10">
          
          {/* --- Blue Card --- */}
          <div className="relative bg-[#E6F0FF] rounded-2xl shadow-lg overflow-hidden flex flex-col sm:flex-row justify-between items-start sm:items-center h-auto sm:h-[245px] px-8 md:px-10 py-8">
            {/* Background Ellipse */}
            <img
              src={Ellipse1}
              alt="Blue ellipse"
              className="absolute top-[-30px] right-[-60px] lg:w-[320px] md:w-[400px] h-auto object-contain opacity-90 pointer-events-none"
            />
            {/* Text */}
            <div className="relative z-10 mb-4 sm:mb-0">
              <h3 className="text-[#333333] font-sans text-2xl md:text-3xl lg:text-4xl leading-[120%] font-normal">
                Resume Tips And
                <br />
                Feedback To Improve
                <br />
                Chances Of Getting 
                <br />
                Hired
              </h3>
            </div>
            {/* Button */}
            <button className="relative z-10 bg-[#0056D2] text-white text-base md:text-lg py-3 px-6 rounded-[14px] hover:bg-[#0043A7] transition-all shadow-md">
              Improve My Resume
            </button>
          </div>

          {/* --- Pink Card --- */}
          <div className="relative bg-[#FFE6E6] rounded-2xl shadow-lg overflow-hidden flex flex-col sm:flex-row justify-between items-start sm:items-center h-auto sm:h-[245px] px-8 md:px-10 py-8">
            {/* Background Ellipse */}
            <img
              src={Ellipse2}
              alt="Pink ellipse"
              className="absolute bottom-[-60px] left-[90px] md:ml-[-20px] sm:ml-[20px] md:w-[600px] lg:w-[420px] h-auto object-contain opacity-90 pointer-events-none"
            />
            {/* Text */}
            <div className="relative z-10 mb-4 sm:mb-0">
              <h3 className="text-[#333333] font-sans text-2xl md:text-3xl lg:text-4xl leading-[120%] font-normal">
                Skill-Building Tasks
                <br />
                And Personalized
                <br />
                Career 
                <br />
                Recommendations
              </h3>
            </div>
            {/* Button */}
            <button className="relative z-10 bg-[#0056D2] text-white text-base md:text-lg py-3 px-6 rounded-[14px] hover:bg-[#0043A7] transition-all shadow-md">
              Enhance My Skills
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}




















































































































































