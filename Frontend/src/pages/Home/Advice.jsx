// import React, { useState } from "react";
// import Ellipse from "../../assets/images/advice/Ellipse24.svg";

// function Advice() {
//   const [showMore, setShowMore] = useState(false);

//   const people = [
//     {
//       id: 1,
//       name: "Ankita Mehta",
//       title: "Senior Recruiter At Bajaj Finserv",
//       quote:
//         "The candidate’s portfolio was outstanding, with a clear demonstration of skills and relevant projects. It was easy to see how their experience aligned with our company’s needs. The AI-driven insights really made their application stand out.",
//       bg: "bg-[#E6F0FF]",
//     },
//     {
//       id: 2,
//       name: "Ankita Mehta",
//       title: "Senior Recruiter At Bajaj Finserv",
//       quote:
//         "I appreciated the candidate’s preparedness and the depth of their portfolio. The skill scores and certifications provided us with a quick yet thorough understanding of their abilities, making the interview process smoother.",
//       bg: "bg-[#FFF4D9]",
//     },
//     {
//       id: 3,
//       name: "Priya Iyer",
//       title: "HR Specialist At Capgemini",
//       quote:
//         "It’s refreshing to see candidates with such well-rounded profiles. The AI-guided pathways have given them a clear edge, and I can easily match them to our open positions. This has made our hiring process much more efficient.",
//       bg: "bg-[#FFE5E9]",
//     },
//   ];

//   // Additional advice shown when "See More" is clicked
//   const morePeople = [
//     {
//       id: 4,
//       name: "Rohit Sharma",
//       title: "Talent Lead At Infosys",
//       quote:
//         "Candidates using this platform demonstrate strong alignment with job requirements. The analytics insights make shortlisting much faster.",
//       bg: "bg-[#E6FFFA]",
//     },
//     {
//       id: 5,
//       name: "Sneha Kapoor",
//       title: "HR Partner At Deloitte",
//       quote:
//         "The data-driven recommendations help us identify top performers effortlessly. It’s a game changer in campus hiring.",
//       bg: "bg-[#F3E8FF]",
//     },
//     {
//       id: 6,
//       name: "Arjun Patel",
//       title: "Senior Recruiter At TCS",
//       quote:
//         "Seeing such structured portfolios really helps us gauge a candidate’s potential. The tool simplifies our screening process and saves valuable time.",
//       bg: "bg-[#FFF0E5]",
//     },
//     {
//       id: 7,
//       name: "Neha Gupta",
//       title: "HR Manager At Wipro",
//       quote:
//         "I’ve been impressed by how accurately the AI highlights a candidate’s strengths and suggests relevant pathways. It truly enhances recruitment efficiency and decision-making.",
//       bg: "bg-[#EDEBFF]",
//     },
//   ];

//   return (
//     <section className="bg-white py-20 font-[Jost]">
//       <div className="max-w-[1200px] mx-auto px-6">
//         {/* ===== Title ===== */}
//         <h2 className="text-[#0061FF] text-[60px] leading-[60px] font-semibold capitalize text-center mb-16">
//           What Recruiters Are Saying
//         </h2>

//         {/* ===== Testimonials Section ===== */}
//         <div className="space-y-10">
//           {/* === Top Blue Card === */}
//           <div
//             className={`${people[0].bg} rounded-[20px] p-10 shadow-sm transition-transform duration-300 hover:scale-[1.01]`}
//           >
//             <p className="text-[#2D2D2D] text-[20px] leading-8 mb-6">
//               “{people[0].quote}”
//             </p>
//             <div className="flex items-center gap-4">
//               <img
//                 src={Ellipse}
//                 alt={people[0].name}
//                 className="w-10 h-10 rounded-full object-cover"
//               />
//               <div>
//                 <p className="text-[#0061FF] font-semibold text-[18px] leading-6">
//                   {people[0].name}
//                 </p>
//                 <p className="text-[#0061FF] text-[14px] leading-5 opacity-80">
//                   {people[0].title}
//                 </p>
//               </div>
//             </div>
//           </div>

//           {/* === Bottom Two Cards === */}
//           <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
//             {people.slice(1).map((item) => (
//               <div
//                 key={item.id}
//                 className={`${item.bg} rounded-[20px] p-10 shadow-sm transition-transform duration-300 hover:scale-[1.01]`}
//               >
//                 <p className="text-[#2D2D2D] text-[20px] leading-8 mb-6">
//                   “{item.quote}”
//                 </p>
//                 <div className="flex items-center gap-4">
//                   <img
//                     src={Ellipse}
//                     alt={item.name}
//                     className="w-10 h-10 rounded-full object-cover"
//                   />
//                   <div>
//                     <p className="text-[#0061FF] font-semibold text-[18px] leading-6">
//                       {item.name}
//                     </p>
//                     <p className="text-[#0061FF] text-[14px] leading-5 opacity-80">
//                       {item.title}
//                     </p>
//                   </div>
//                 </div>
//               </div>
//             ))}
//           </div>

//           {/* === See More Section === */}
//           {showMore && (
//             <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mt-8 transition-all duration-500">
//               {morePeople.map((item) => (
//                 <div
//                   key={item.id}
//                   className={`${item.bg} rounded-[20px] p-10 shadow-sm transition-transform duration-300 hover:scale-[1.01]`}
//                 >
//                   <p className="text-[#2D2D2D] text-[20px] leading-8 mb-6">
//                     “{item.quote}”
//                   </p>
//                   <div className="flex items-center gap-4">
//                     <img
//                       src={Ellipse}
//                       alt={item.name}
//                       className="w-10 h-10 rounded-full object-cover"
//                     />
//                     <div>
//                       <p className="text-[#0061FF] font-semibold text-[18px] leading-6">
//                         {item.name}
//                       </p>
//                       <p className="text-[#0061FF] text-[14px] leading-5 opacity-80">
//                         {item.title}
//                       </p>
//                     </div>
//                   </div>
//                 </div>
//               ))}
//             </div>
//           )}

//           {/* === See More / See Less Button === */}
//           <div className="text-right mt-6">
//             <button
//               onClick={() => setShowMore(!showMore)}
//               className="text-[#0061FF] text-[14px] font-semibold inline-flex items-center hover:underline focus:outline-none"
//             >
//               {showMore ? "See Less Advice" : "See More Advice"}
//               <svg
//                 xmlns="http://www.w3.org/2000/svg"
//                 className="w-4 h-4 ml-1 stroke-current"
//                 fill="none"
//                 strokeWidth={2}
//                 strokeLinecap="round"
//                 strokeLinejoin="round"
//                 viewBox="0 0 24 24"
//               >
//                 <polyline points="9 6 15 12 9 18" />
//               </svg>
//             </button>
//           </div>
//         </div>
//       </div>
//     </section>
//   );
// }

// export default Advice;


import React, { useState } from "react";
import Ellipse from "../../assets/images/advice/Ellipse24.svg";

function Advice() {
  const [showMore, setShowMore] = useState(false);

  const people = [
    {
      id: 1,
      name: "Ankita Mehta",
      title: "Senior Recruiter At Bajaj Finserv",
      quote:
        "The candidate’s portfolio was outstanding, with a clear demonstration of skills and relevant projects. It was easy to see how their experience aligned with our company’s needs. The AI-driven insights really made their  application stand out.",
      bg: "bg-[#E6F0FF]",
    },
    {
      id: 2,
      name: "Ankita Mehta",
      title: "Senior Recruiter At Bajaj Finserv",
      quote:
        "I appreciated the candidate’s preparedness and the depth of their portfolio. The skill scores and certifications provided us with a quick yet thorough understanding of their abilities, making the interview process smoother.",
      bg: "bg-[#FFF4D9]",
    },
    {
      id: 3,
      name: "Priya Iyer",
      title: "HR Specialist At Capgemini",
      quote:
        "It’s refreshing to see candidates with such well-rounded profiles. The AI-guided pathways have given them a clear edge, and I can easily match them to our open positions. This has made our hiring process much more efficient.",
      bg: "bg-[#FFE5E9]",
    },
  ];

  // Additional advice shown when "See More" is clicked
  const morePeople = [
    {
      id: 4,
      name: "Rohit Sharma",
      title: "Talent Lead At Infosys",
      quote:
        "Candidates using this platform demonstrate strong alignment with job requirements. The analytics insights make shortlisting much faster.",
      bg: "bg-[#E6FFFA]",
    },
    {
      id: 5,
      name: "Sneha Kapoor",
      title: "HR Partner At Deloitte",
      quote:
        "The data-driven recommendations help us identify top performers effortlessly. It’s a game changer in campus hiring.",
      bg: "bg-[#F3E8FF]",
    },
    {
      id: 6,
      name: "Arjun Patel",
      title: "Senior Recruiter At TCS",
      quote:
        "Seeing such structured portfolios really helps us gauge a candidate’s potential. The tool simplifies our screening process and saves valuable time.",
      bg: "bg-[#FFF0E5]",
    },
    {
      id: 7,
      name: "Neha Gupta",
      title: "HR Manager At Wipro",
      quote:
        "I’ve been impressed by how accurately the AI highlights a candidate’s strengths and suggests relevant pathways. It truly enhances recruitment efficiency and decision-making.",
      bg: "bg-[#EDEBFF]",
    },
  ];

  return (
    <section className="bg-white py-20 font-sans">
      <div className="max-w-[1200px] mx-auto px-6">
        {/* ===== Title ===== */}
        <h2 className="text-[#0056D2] text-[60px] leading-[60px] font-semibold capitalize text-center mb-16">
          What Recruiters Are Saying
        </h2>

        {/* ===== Testimonials Section ===== */}
        <div className="space-y-10">
          {/* === Top Blue Card === */}
          <div
            className={`${people[0].bg} rounded-[20px] p-10 shadow-sm transition-transform duration-300 hover:scale-[1.01]`}
          >
            <p className="text-[#2D2D2D] text-[21px] leading-8 mb-6">
              “{people[0].quote}”
            </p>
            <div className="flex items-center gap-4">
              <img
                src={Ellipse}
                alt={people[0].name}
                className="w-10 h-10 rounded-full object-cover"
              />
              <div>
                <p className="text-[#0056D2] text-[18px] leading-6 py-3 font-jost font-regular">
                <p className="text-[#0056D2] font-semibold text-[18px] leading-6 py-3">
                  {people[0].name}
                </p>
                <p className="text-[#0056D2] text-[14px] leading-5 opacity-80">
                  {people[0].title}
                </p>
              </div>
            </div>
          </div>

          {/* === Bottom Two Cards === */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {people.slice(1).map((item) => (
              <div
                key={item.id}
                className={`${item.bg} rounded-[20px] p-10 shadow-sm transition-transform duration-300 hover:scale-[1.01]`}
              >
                <p className="text-[#2D2D2D] text-[20px] leading-8 mb-6">
                  “{item.quote}”
                </p>
                <div className="flex items-center gap-4">
                  <img
                    src={Ellipse}
                    alt={item.name}
                    className="w-10 h-10 rounded-full object-cover"
                  />
                  <div>
                    <p className="text-[#0056D2] text-[18px] leading-6 py-3 font-jost font-regular">
                    <p className="text-[#0056D2] font-semibold text-[18px] leading-6 py-3">
                      {item.name}
                    </p>
                    <p className="text-[#0056D2] text-[14px] leading-5 opacity-80">
                      {item.title}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* === See More Section === */}
          {showMore && (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mt-8 transition-all duration-500">
              {morePeople.map((item) => (
                <div
                  key={item.id}
                  className={`${item.bg} rounded-[20px] p-10 shadow-sm transition-transform duration-300 hover:scale-[1.01]`}
                >
                  <p className="text-[#2D2D2D] text-[20px] leading-8 mb-6">
                    “{item.quote}”
                  </p>
                  <div className="flex items-center gap-4">
                    <img
                      src={Ellipse}
                      alt={item.name}
                      className="w-10 h-10 rounded-full object-cover"
                    />
                    <div>
                      <p className="text-[#0056D2] text-[18px] leading-6 py-3 font-jost font-regular">
                      <p className="text-[#0056D2] font-semibold text-[18px] leading-6 py-3">
                        {item.name}
                      </p>
                      <p className="text-[#0056D2] text-[14px] leading-5 opacity-80">
                        {item.title}
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* === See More / See Less Button === */}
          <div className="text-right mt-6">
            <button
              onClick={() => setShowMore(!showMore)}
              className="text-[#0061FF] text-[14px] font-semibold inline-flex items-center hover:underline focus:outline-none"
            >
              {showMore ? "See Less Advice" : "See More Advice"}
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="w-4 h-4 ml-1 stroke-current"
                fill="none"
                strokeWidth={2}
                strokeLinecap="round"
                strokeLinejoin="round"
                viewBox="0 0 24 24"
              >
                <polyline points="9 6 15 12 9 18" />
              </svg>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Advice;

