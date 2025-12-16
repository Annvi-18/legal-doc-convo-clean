// // import React from 'react';
// // import { Link, NavLink } from 'react-router-dom';

// // function Navbar() {
// //     return (
// //         <header className="nav-root">
// //             <div className="nav-inner">
// //                 <Link to="/" className="nav-brand">
// //                     <svg width="28" height="28" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"><rect width="24" height="24" rx="6" fill="white"/><path d="M6 8h12v2H6zM6 12h8v2H6z" fill="#0B2B5A"/></svg>
// //                     <div style={{display:'flex',flexDirection:'column',lineHeight:1}}>
// //                         <span style={{fontWeight:800}}>BharatLex AI</span>
// //                         <small className="nav-sub">Legal QnA</small>
// //                     </div>
// //                 </Link>

// //                 <nav className="nav-links">
// //                     <NavLink to="/" className={({isActive}) => 'nav-link ' + (isActive? 'nav-active':'')} end>Home</NavLink>
// //                     <NavLink to="/about" className={({isActive}) => 'nav-link ' + (isActive? 'nav-active':'')}>About</NavLink>
// //                     <NavLink to="/qna" className={({isActive}) => 'nav-link ' + (isActive? 'nav-active':'')}>QnA</NavLink>
// //                 </nav>
// //             </div>
// //         </header>
// //     );
// // }

// // export default Navbar;



// import React from 'react';
// import { Link, NavLink } from 'react-router-dom';

// function Navbar() {
//   return (
//     <header className="bg-gray-900 text-white shadow-md">
//       <div className="container mx-auto flex justify-between items-center px-4 md:px-8 py-3">
//         {/* Brand */}
//         <Link to="/" className="flex items-center gap-2 hover:opacity-90 transition">
//           <div className="flex items-center justify-center w-8 h-8 bg-white rounded-md">
//             <svg
//               width="20"
//               height="20"
//               viewBox="0 0 24 24"
//               fill="none"
//               xmlns="http://www.w3.org/2000/svg"
//             >
//               <rect width="24" height="24" rx="6" fill="white" />
//               <path d="M6 8h12v2H6zM6 12h8v2H6z" fill="#0B2B5A" />
//             </svg>
//           </div>

//           <div className="flex flex-col leading-tight">
//             <span className="font-extrabold text-lg tracking-tight">BharatLex AI</span>
//             <small className="text-gray-400 text-xs">Legal QnA</small>
//           </div>
//         </Link>

//         {/* Nav Links */}
//         <nav className="flex items-center gap-6 text-sm md:text-base">
//           <NavLink
//             to="/"
//             end
//             className={({ isActive }) =>
//               `hover:text-blue-400 transition ${isActive ? 'text-blue-400 font-semibold' : 'text-gray-300'}`
//             }
//           >
//             Home
//           </NavLink>
//           <NavLink
//             to="/about"
//             className={({ isActive }) =>
//               `hover:text-blue-400 transition ${isActive ? 'text-blue-400 font-semibold' : 'text-gray-300'}`
//             }
//           >
//             About
//           </NavLink>
//           <NavLink
//             to="/qna"
//             className={({ isActive }) =>
//               `hover:text-blue-400 transition ${isActive ? 'text-blue-400 font-semibold' : 'text-gray-300'}`
//             }
//           >
//             QnA
//           </NavLink>
//         </nav>
//       </div>
//     </header>
//   );
// }

// export default Navbar;






// import React from "react";
// import { Link, NavLink } from "react-router-dom";

// function Navbar() {
//   return (
//     <header className="fixed top-0 w-full z-30 bg-[#0a1124] shadow-lg border-b border-white/5">
//       <nav className="max-w-7xl mx-auto flex items-center justify-between px-8 py-4">
        
//         {/* Logo */}
//         <Link to="/" className="flex items-center gap-3">
//           <div className="w-9 h-9 bg-white rounded-md flex items-center justify-center">
//             <span className="text-[#0a1124] font-bold text-lg">≡</span>
//           </div>
//           <div className="leading-tight">
//             <p className="font-extrabold tracking-wide text-white">BharatLex AI</p>
//             <p className="text-[10px] text-gray-400 -mt-0.5">Legal QnA</p>
//           </div>
//         </Link>

//         {/* Links */}
//         <div className="flex items-center gap-10 text-sm">
//           {[
//             ["Home", "/"],
//             ["About", "/about"],
//             ["QnA", "/qna"],
//           ].map(([label, path]) => (
//             <NavLink
//               key={label}
//               to={path}
//               className={({ isActive }) =>
//                 `transition ${
//                   isActive ? "text-blue-300" : "text-gray-300 hover:text-blue-400"
//                 }`
//               }
//             >
//               {label}
//             </NavLink>
//           ))}
//         </div>

//       </nav>
//     </header>
//   );
// }

// export default Navbar;



import React from "react";
import { Link, NavLink } from "react-router-dom";
import { motion } from "framer-motion";

function Navbar() {
  return (
    <motion.header
      initial={{ y: -60, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.8, ease: "easeOut" }}
      className="fixed top-0 w-full z-50 backdrop-blur-xl bg-white/5 border-b border-white/10 shadow-[0_0_30px_rgba(0,0,0,0.4)]"
    >
      <div className="max-w-7xl mx-auto flex items-center justify-between px-8 py-4">

        {/* LOGO & BRAND */}
        <Link to="/" className="flex items-center gap-3 group">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-blue-400 to-cyan-500 flex items-center justify-center shadow-lg group-hover:scale-[1.05] transition">
            <span className="text-[#030509] font-extrabold text-lg">≡</span>
          </div>
          <div className="leading-tight">
            <p className="font-extrabold tracking-wide text-white group-hover:text-cyan-300 transition">
              BharatLex AI
            </p>
            <p className="text-[11px] text-gray-400 -mt-1">
              Legal Intelligence
            </p>
          </div>
        </Link>

        {/* NAV LINKS */}
        <nav className="flex items-center gap-10 text-sm">
          {[
            ["Home", "/"],
            ["About", "/about"],
            ["QnA", "/qna"],
          ].map(([label, path], index) => (
            <NavLink
              key={index}
              to={path}
              className={({ isActive }) =>
                `
                relative group transition font-medium
                ${isActive ? "text-cyan-300" : "text-gray-300 hover:text-white"}
                `
              }
            >
              {label}
              {/* Underline Animation */}
              <span className="absolute left-0 -bottom-1 h-[2px] w-0 bg-gradient-to-r from-blue-400 to-cyan-400 group-hover:w-full transition-all duration-300"></span>
            </NavLink>
          ))}
        </nav>

      </div>

      {/* Under-glow gradient */}
      <div className="absolute inset-x-0 -bottom-6 h-6 bg-gradient-to-b from-white/10 to-transparent pointer-events-none"></div>
    </motion.header>
  );
}

export default Navbar;






