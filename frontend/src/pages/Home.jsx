// // // // // import React from 'react';
// // // // // import { Link } from 'react-router-dom';

// // // // // function Home(){
// // // // //     return (
// // // // //         <>
// // // // //             <section className="hero subtle-animate" style={{background:'linear-gradient(180deg, rgba(11,43,90,0.03), rgba(255,255,255,0))', position:'relative', overflow:'hidden'}}>
// // // // //                 <div className="decor-shape med float" aria-hidden="true" />
// // // // //                 <div className="decor-shape small" aria-hidden="true" />

// // // // //                 <div className="hero-intro fade-in" style={{zIndex:2}}>
// // // // //                     <h1 className="hero-title">Welcome to <span className="gradient-title">BharatLex AI</span></h1>
// // // // //                     <p className="hero-sub">Upload legal documents and ask focused questions. Get concise, sourced answers powered by embeddings and on-device models — built to help legal teams and researchers.</p>

// // // // //                     <div className="hero-row">
// // // // //                         <div className="hero-ctas" style={{display:'flex', gap:'0.75rem'}}>
// // // // //                             <Link to="/qna" className="btn-primary" style={{animationDelay:'0.12s'}}>Go to QnA</Link>
// // // // //                             <Link to="/about" className="btn-ghost" style={{animationDelay:'0.18s'}}>About BharatLex AI</Link>
// // // // //                         </div>

// // // // //                         <div style={{marginLeft:'1rem'}} className="fade-in-slow" aria-hidden="true">
// // // // //                             <small style={{color:'var(--muted)'}}>Prototype · Local index · Privacy-first</small>
// // // // //                         </div>
// // // // //                     </div>

// // // // //                     <div className="stats-row" style={{marginTop:'1.4rem'}}>
// // // // //                         <div className="stat fade-in" style={{animationDelay:'0.22s'}}>
// // // // //                             <span className="stat-number">1,200+</span>
// // // // //                             <small style={{color:'var(--muted)'}}>Documents processed</small>
// // // // //                         </div>
// // // // //                         <div className="stat fade-in" style={{animationDelay:'0.28s'}}>
// // // // //                             <span className="stat-number">99%</span>
// // // // //                             <small style={{color:'var(--muted)'}}>Relevant retrieval (est.)</small>
// // // // //                         </div>
// // // // //                         <div className="stat fade-in" style={{animationDelay:'0.34s'}}>
// // // // //                             <span className="stat-number"><span style={{color:'var(--navy-2)'}}>0</span> external</span>
// // // // //                             <small style={{color:'var(--muted)'}}>External uploads</small>
// // // // //                         </div>
// // // // //                     </div>

// // // // //                     <div className="testimonial fade-in-slow" style={{animationDelay:'0.42s'}}>
// // // // //                         “Saved our team hours during contract review — the answers are fast and the sources are shown.” — Legal Ops
// // // // //                     </div>
// // // // //                 </div>
// // // // //             </section>

// // // // //             <div className="page-container">
// // // // //                 <section className="card subtle-animate" style={{marginTop:'1.5rem'}}>
// // // // //                     <div className="key-features">
// // // // //                         <div className="kf-card slide-up" style={{animationDelay:'0.16s'}}>
// // // // //                             <h4>Upload Documents</h4>
// // // // //                             <p>Drop PDFs or text files. The system builds embeddings so your files become searchable knowledge.</p>
// // // // //                         </div>
// // // // //                         <div className="kf-card slide-up" style={{animationDelay:'0.22s'}}>
// // // // //                             <h4>Ask Questions</h4>
// // // // //                             <p>Ask specific legal questions and get short, referenced answers with supporting snippets.</p>
// // // // //                         </div>
// // // // //                         <div className="kf-card slide-up" style={{animationDelay:'0.28s'}}>
// // // // //                             <h4>Fast Results</h4>
// // // // //                             <p>Designed for speed — retrieve relevant passages and answer in under a few seconds.</p>
// // // // //                         </div>
// // // // //                         <div className="kf-card slide-up" style={{animationDelay:'0.34s'}}>
// // // // //                             <h4>Secure by Design</h4>
// // // // //                             <p>Files stay local to your workspace in this prototype. No unnecessary external uploads.</p>
// // // // //                         </div>
// // // // //                     </div>
// // // // //                 </section>
// // // // //             </div>
// // // // //         </>
// // // // //     );
// // // // // }

// // // // // export default Home;


// // // // import React from "react";
// // // // import { Link } from "react-router-dom";

// // // // export default function Home() {
// // // //   return (
// // // //     <div className="min-h-screen flex flex-col bg-gradient-to-b from-gray-950 via-gray-900 to-gray-800 text-white overflow-hidden">
// // // //       {/* Hero Section */}
// // // //       <section className="flex flex-col items-center justify-center text-center py-24 px-6 relative">
// // // //         {/* Decorative Gradient Blur */}
// // // //         <div className="absolute top-0 left-1/2 transform -translate-x-1/2 w-[400px] h-[500px] bg-blue-600/20 rounded-full blur-[160px]" />

// // // //         <h1 className="text-4xl md:text-6xl font-bold mb-4 leading-tight">
// // // //           Welcome to{" "}
// // // //           <span className="bg-gradient-to-r from-blue-400 to-cyan-300 bg-clip-text text-transparent">
// // // //             BharatLex AI
// // // //           </span>
// // // //         </h1>

// // // //         <p className="text-gray-300 max-w-2xl text-base md:text-lg mb-8">
// // // //           Upload legal documents and ask focused questions. Get concise,
// // // //           well-sourced answers — built to help legal teams and researchers.
// // // //         </p>

// // // //         {/* CTA Buttons */}
// // // //         <div className="flex gap-4 justify-center mb-6">
// // // //           <Link
// // // //             to="/qna"
// // // //             className="bg-blue-600 hover:bg-blue-700 transition px-6 py-3 rounded-full font-medium shadow-md"
// // // //           >
// // // //             Go to QnA
// // // //           </Link>
// // // //           <Link
// // // //             to="/about"
// // // //             className="border border-gray-500 hover:border-blue-400 hover:text-blue-400 transition px-6 py-3 rounded-full font-medium"
// // // //           >
// // // //             About BharatLex AI
// // // //           </Link>
// // // //         </div>

// // // //         <small className="text-gray-500 italic">
// // // //           Prototype · Local index · Privacy-first
// // // //         </small>

// // // //         {/* Stats */}
// // // //         <div className="flex flex-wrap justify-center gap-8 mt-14">
// // // //           <Stat number="1,200+" label="Documents processed" delay="100" />
// // // //           <Stat number="99%" label="Relevant retrieval (est.)" delay="200" />
// // // //           <Stat number="0" label="External uploads" delay="300" />
// // // //         </div>

// // // //         {/* Quote */}
// // // //         <div className="mt-12 text-gray-400 italic max-w-xl text-center text-sm md:text-base">
// // // //           “Saved our team hours during contract review — the answers are fast
// // // //           and the sources are shown.” — Legal Ops
// // // //         </div>
// // // //       </section>

// // // //       {/* Features Section */}
// // // //       <section className="bg-gray-900/60 border-t border-gray-800 py-16 px-6">
// // // //         <h2 className="text-3xl font-semibold text-center mb-10">
// // // //           Key Features
// // // //         </h2>

// // // //         <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4 max-w-6xl mx-auto">
// // // //           <FeatureCard
// // // //             title="Upload Documents"
// // // //             desc="Drop PDFs or text files. The system builds embeddings so your files become searchable knowledge."
// // // //           />
// // // //           <FeatureCard
// // // //             title="Ask Questions"
// // // //             desc="Ask specific legal questions and get short, referenced answers with supporting snippets."
// // // //           />
// // // //           <FeatureCard
// // // //             title="Fast Results"
// // // //             desc="Retrieve relevant passages and answers in just seconds — optimized for responsiveness."
// // // //           />
// // // //           <FeatureCard
// // // //             title="Secure by Design"
// // // //             desc="Your files stay local in this prototype — ensuring complete privacy and no external uploads."
// // // //           />
// // // //         </div>
// // // //       </section>

// // // //       {/* Footer */}
// // // //       <footer className="bg-gray-950 border-t border-gray-800 py-4 text-center text-sm text-gray-500">
// // // //         © 2025 BharatLex AI Legal Assistant — Built for Prototyping
// // // //       </footer>
// // // //     </div>
// // // //   );
// // // // }

// // // // /* --- Subcomponents --- */

// // // // function Stat({ number, label }) {
// // // //   return (
// // // //     <div className="text-center">
// // // //       <h3 className="text-3xl font-semibold text-blue-400">{number}</h3>
// // // //       <p className="text-gray-400 text-sm">{label}</p>
// // // //     </div>
// // // //   );
// // // // }

// // // // function FeatureCard({ title, desc }) {
// // // //   return (
// // // //     <div className="bg-gray-800/60 border border-gray-700 rounded-2xl p-6 hover:border-blue-500 transition shadow-md hover:shadow-blue-900/30">
// // // //       <h4 className="text-lg font-semibold text-blue-400 mb-2">{title}</h4>
// // // //       <p className="text-gray-300 text-sm leading-relaxed">{desc}</p>
// // // //     </div>
// // // //   );
// // // // }




// // // import React from "react";
// // // import { Link } from "react-router-dom";

// // // function Home() {
// // //   return (
// // //     <div className="min-h-screen text-white bg-[#030712] flex flex-col items-center">
// // //       {/* Hero Section */}
// // //       <section
// // //         className="w-full flex flex-col items-center justify-center text-center px-6 pt-28 pb-40"
// // //         style={{
// // //           background:
// // //             "radial-gradient(circle at top center, rgba(37, 99, 235, 0.15), transparent 70%)",
// // //         }}
// // //       >
// // //         <h1 className="text-4xl md:text-6xl font-extrabold mb-4">
// // //           Welcome to <span className="text-blue-400">BharatLex AI</span>
// // //         </h1>

// // //         <p className="text-gray-400 max-w-2xl mx-auto mb-8">
// // //           Upload legal documents and ask focused questions. Get concise,
// // //           well-sourced answers — built to help legal teams and researchers.
// // //         </p>

// // //         <div className="flex flex-wrap justify-center gap-4 mb-10">
// // //           <Link
// // //             to="/qna"
// // //             className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-lg font-medium transition"
// // //           >
// // //             Go to QnA
// // //           </Link>
// // //           <Link
// // //             to="/about"
// // //             className="border border-gray-600 hover:bg-gray-800 text-white px-6 py-3 rounded-lg font-medium transition"
// // //           >
// // //             About BharatLex AI
// // //           </Link>
// // //         </div>

// // //         <p className="text-gray-500 text-sm mb-8">
// // //           Prototype • Local index • Privacy-first
// // //         </p>

// // //         <div className="flex flex-wrap justify-center gap-10 text-center">
// // //           <div>
// // //             <p className="text-2xl font-bold text-blue-400">1,200+</p>
// // //             <p className="text-gray-400 text-sm">Documents processed</p>
// // //           </div>
// // //           <div>
// // //             <p className="text-2xl font-bold text-blue-400">99%</p>
// // //             <p className="text-gray-400 text-sm">Relevant retrieval (est.)</p>
// // //           </div>
// // //           <div>
// // //             <p className="text-2xl font-bold text-blue-400">0</p>
// // //             <p className="text-gray-400 text-sm">External uploads</p>
// // //           </div>
// // //         </div>

// // //         <p className="text-gray-400 italic mt-8 max-w-xl mx-auto">
// // //           “Saved our team hours during contract review — the answers are fast
// // //           and the sources are shown.” — Legal Ops
// // //         </p>
// // //       </section>

// // //       {/* Spacer before features */}
// // //       <div className="h-32 sm:h-48 md:h-64"></div>

// // //       {/* Key Features Section */}
// // //       <section id="features" className="py-24 bg-[#0a0a0a] w-full">
// // //         <h2 className="text-3xl font-bold mb-12 text-center">
// // //           Key Features
// // //         </h2>

// // //         <div className="max-w-6xl mx-auto grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6 px-4">
// // //           {[
// // //             {
// // //               title: "Upload Documents",
// // //               desc: "Upload legal docs in seconds for instant parsing.",
// // //             },
// // //             {
// // //               title: "Ask Questions",
// // //               desc: "Query your documents using natural language.",
// // //             },
// // //             {
// // //               title: "Fast Results",
// // //               desc: "AI answers sourced and summarized in moments.",
// // //             },
// // //             {
// // //               title: "Secure by Design",
// // //               desc: "All data stays private and local by default.",
// // //             },
// // //           ].map((f) => (
// // //             <div
// // //               key={f.title}
// // //               className="bg-gray-800/70 hover:bg-gray-700 transition rounded-xl p-6 text-center shadow-lg"
// // //             >
// // //               <h3 className="text-lg font-semibold mb-2 text-blue-400">
// // //                 {f.title}
// // //               </h3>
// // //               <p className="text-gray-400 text-sm">{f.desc}</p>
// // //             </div>
// // //           ))}
// // //         </div>
// // //       </section>
// // //     </div>
// // //   );
// // // }

// // // export default Home;






// // // may work for finals
// // import React from "react";
// // import { Link } from "react-router-dom";
// // import { motion } from "framer-motion";

// // function Home() {
// //   return (
// //     <div className="min-h-screen text-white bg-[#030509] flex flex-col items-center">
// //       {/* Hero Section */}
// //       <section
// //         className="w-full min-h-[100vh] flex flex-col items-center justify-center text-center px-6 pt-32 pb-48"
// //         style={{
// //           background:
// //             `
// //       radial-gradient(circle at 50% 10%, rgba(15, 76, 129, 0.35), rgba(3, 7, 18, 1) 80%),
// //       linear-gradient(to bottom, rgba(3,7,18,1) 0%, #050B17 100%)
// //     `, }}
// //       >
// //         <h1 className="text-4xl md:text-6xl font-extrabold mb-4 leading-tight">
// //           Welcome to{" "}
// //           <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-cyan-300">
// //             BharatLex AI
// //           </span>
// //         </h1>

// //         <p className="text-gray-300 max-w-2xl mx-auto mb-10">
// //           Upload legal documents and ask focused questions. Get concise,
// //           well-sourced answers — built to help legal teams and researchers.
// //         </p>

// //         <div className="flex flex-wrap justify-center gap-4 mb-10">
// //           <Link
// //             to="/qna"
// //             className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-lg font-medium transition"
// //           >
// //             Go to QnA
// //           </Link>
// //           <Link
// //             to="/about"
// //             className="border border-blue-400 text-blue-300 hover:bg-blue-400/15 px-6 py-3 rounded-lg font-medium transition"
// //           >
// //             About BharatLex AI
// //           </Link>
// //         </div>

// //         <p className="text-gray-500 text-sm mb-8">
// //           Prototype • Local index • Privacy-first
// //         </p>

// //         <div className="flex flex-wrap justify-center gap-12 text-center">
// //           <div>
// //             <p className="text-2xl font-bold text-blue-400">1,200+</p>
// //             <p className="text-gray-400 text-sm">Documents processed</p>
// //           </div>
// //           <div>
// //             <p className="text-2xl font-bold text-blue-400">99%</p>
// //             <p className="text-gray-400 text-sm">Relevant retrieval (est.)</p>
// //           </div>
// //           <div>
// //             <p className="text-2xl font-bold text-blue-400">0</p>
// //             <p className="text-gray-400 text-sm">External uploads</p>
// //           </div>
// //         </div>

// //         <p className="text-gray-400 italic mt-10 max-w-xl mx-auto">
// //           “Saved our team hours during contract review — the answers are fast and the
// //           sources are shown.” — Legal Ops
// //         </p>
// //       </section>

// //       {/* Smooth Fade Bridge */}
// //       {/* <div className="w-full h-40 bg-gradient-to-b from-transparent to-[#071427]"></div> */}

// //       <div className="w-full h-32 bg-gradient-to-b from-transparent to-[#050B17]"></div>

// //       {/* Key Features Section */}
// //       <section
// //         id="features"
// //         className="py-24 w-full"
// //         style={{
// //           background:
// //            `
// //       linear-gradient(180deg, #050B17 0%, #07162C 50%, #0A1F3A 100%)
// //     `,  }}
// //       >
// //         <h2 className="text-3xl font-bold mb-16 text-center text-blue-300">
// //           Key Features
// //         </h2>

// //         <div className="max-w-6xl mx-auto grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-8 px-6">
// //           {[
// //             {
// //               title: "Upload Documents",
// //               desc: "Upload legal docs in seconds for instant parsing.",
// //             },
// //             {
// //               title: "Ask Questions",
// //               desc: "Query your documents using natural language.",
// //             },
// //             {
// //               title: "Fast Results",
// //               desc: "AI answers sourced and summarized in moments.",
// //             },
// //             {
// //               title: "Secure by Design",
// //               desc: "All data stays private and local by default.",
// //             },
// //           ].map((f, index) => (
// //             <motion.div
// //               key={f.title}
// //               className="bg-[#0e223f]/60 border border-blue-700/20 rounded-xl p-6 text-center shadow-xl backdrop-blur-md hover:scale-[1.04] hover:border-blue-400/60 transition"
// //               initial={{ opacity: 0, y: 50 }}
// //               whileInView={{ opacity: 1, y: 0 }}
// //               transition={{ duration: 0.6, delay: index * 0.18 }}
// //               viewport={{ once: true }}
// //             >
// //               <h3 className="text-lg font-semibold mb-2 text-blue-300">
// //                 {f.title}
// //               </h3>
// //               <p className="text-gray-300 text-sm leading-relaxed">{f.desc}</p>
// //             </motion.div>
// //           ))}
// //         </div>
// //       </section>
// //     </div>
// //   );
// // }

// // export default Home;





// works-2 
import React from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";

function Home() {
  return (
    <div className="min-h-screen text-white bg-[#030509] flex flex-col items-center">

      {/* HERO SECTION */}
      <section
        className="w-full min-h-[100vh] flex flex-col items-center justify-center text-center px-6 relative"
        style={{
          background: `
            radial-gradient(circle at 50% 10%, rgba(50,120,200,0.25), rgba(3,7,18,1) 85%),
            linear-gradient(to bottom, rgba(3,7,18,1) 0%, #050B17 100%)
          `,
        }}
      >

        {/* Glow Aura */}
        <div className="absolute inset-0 blur-[140px] bg-blue-700/10 pointer-events-none"></div>

        <motion.h1
          initial={{ opacity: 0, y: 60 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.2, ease: "easeOut" }}
          className="text-5xl md:text-7xl font-extrabold leading-tight"
        >
          Welcome to{" "}
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-300 to-blue-500">
            BharatLex AI
          </span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 60 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.4, ease: "easeOut", delay: 0.2 }}
          className="text-gray-300 max-w-2xl mx-auto mt-6 mb-10 text-lg"
        >
          A next-generation legal intelligence system. Ask precise questions from your contracts — get accurate, context-aware answers instantly.
        </motion.p>

        {/* Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 60 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.4, delay: 0.4 }}
          className="flex gap-4 mb-14"
        >
          <Link
            to="/qna"
            className="px-7 py-3 rounded-xl bg-blue-600 hover:bg-blue-700 transition shadow-lg hover:shadow-blue-500/30 hover:scale-[1.03] font-medium"
          >
            Go to QnA
          </Link>

          <Link
            to="/about"
            className="px-7 py-3 rounded-xl border border-blue-400/40 hover:border-blue-300 transition hover:scale-[1.03] font-medium text-blue-300"
          >
            About BharatLex AI
          </Link>
        </motion.div>

        {/* Glass Stats Row */}
        <motion.div
          initial={{ opacity: 0, y: 60 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.4, delay: 0.6 }}
          className="flex flex-wrap justify-center gap-6"
        >
          {[
            ["1,200+", "Documents processed"],
            ["99%", "Relevant retrieval (est.)"],
            ["0", "External uploads"],
          ].map(([value, label], idx) => (
            <div
              key={idx}
              className="backdrop-blur-xl bg-white/5 border border-white/10 rounded-2xl px-8 py-5 text-center shadow-lg hover:shadow-blue-500/20 transition"
            >
              <p className="text-3xl font-extrabold text-blue-300">{value}</p>
              <p className="text-gray-400 text-sm mt-1">{label}</p>
            </div>
          ))}
        </motion.div>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1.6, delay: 0.9 }}
          className="text-gray-400 italic mt-12 max-w-xl mx-auto"
        >
          “Transformed our contract review workflow — fast insights, reliable responses, zero data leakage.” — Legal Ops
        </motion.p>

      </section>

      {/* KEY FEATURES SECTION */}
      <section
        id="features"
        className="py-32 w-full"
        style={{
          background: `
            linear-gradient(180deg, #050B17 0%, #07162C 50%, #0A1F3A 100%)
          `,
        }}
      >
        <motion.h2
          className="text-4xl font-bold text-center mb-20"
          initial={{ opacity: 0, y: 60 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.0 }}
          viewport={{ once: true }}
        >
          Key Features
        </motion.h2>

        <div className="max-w-6xl mx-auto grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-10 px-6">

          {[
            ["Upload Documents", "Instant processing of legal PDFs."],
            ["Ask Questions", "Query using natural language."],
            ["Fast Results", "AI-powered context extraction."],
            ["Secure by Design", "No cloud data exposure."],
          ].map(([title, desc], index) => (
            <motion.div
              key={index}
              className="p-6 rounded-2xl bg-white/5 border border-white/10 backdrop-blur-md text-center shadow-lg hover:shadow-blue-500/20 hover:scale-[1.03] transition"
              initial={{ opacity: 0, y: 80 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 1.0, delay: index * 0.2 }}
              viewport={{ once: true }}
            >
              <h3 className="text-lg font-semibold text-blue-300 mb-2">{title}</h3>
              <p className="text-gray-300 text-sm">{desc}</p>
            </motion.div>
          ))}
        </div>
      </section>
    </div>
  );
}

export default Home;



// import React from "react";
// import { Link } from "react-router-dom";
// import { motion } from "framer-motion";

// function Home() {
//   return (
//     <div className="min-h-screen text-white bg-[#030509] flex flex-col items-center">

//       {/* HERO SECTION */}
//       <section
//         className="w-full min-h-[100vh] flex flex-col items-center justify-center text-center px-6 relative"
//         style={{
//           background: `
//             radial-gradient(circle at 50% 10%, rgba(58,83,155,0.25), rgba(3,7,18,1) 85%),
//             linear-gradient(to bottom, #030509, #050B17)
//           `,
//         }}
//       >

//         {/* Soft ambient layer */}
//         <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(255,255,255,0.06),transparent_70%)] pointer-events-none" />

//         {/* Headline (unchanged animation) */}
//         <motion.h1
//           initial={{ opacity: 0, y: 60 }}
//           animate={{ opacity: 1, y: 0 }}
//           transition={{ duration: 1.2, ease: "easeOut" }}
//           className="text-5xl md:text-7xl font-semibold leading-tight tracking-tight"
//         >
//           Welcome to{" "}
//           <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#BFD9FF] to-[#7EA2E4]">
//             BharatLex AI
//           </span>
//         </motion.h1>

//         {/* Subheading (unchanged animation) */}
//         <motion.p
//           initial={{ opacity: 0, y: 60 }}
//           animate={{ opacity: 1, y: 0 }}
//           transition={{ duration: 1.3, ease: "easeOut", delay: 0.2 }}
//           className="text-gray-300 max-w-2xl mx-auto mt-6 mb-10 text-lg leading-relaxed"
//         >
//           Upload legal documents and ask focused questions. Get concise, well-sourced answers built for legal teams & researchers.
//         </motion.p>

//         {/* Buttons (unchanged animation) */}
//         <motion.div
//           initial={{ opacity: 0, y: 60 }}
//           animate={{ opacity: 1, y: 0 }}
//           transition={{ duration: 1.3, delay: 0.4 }}
//           className="flex flex-wrap justify-center gap-4 mb-14"
//         >
//           <Link
//             to="/qna"
//             className="px-7 py-3 rounded-xl bg-[#3B5BA9] hover:bg-[#4D6CC4] shadow-sm hover:shadow-blue-500/20 hover:scale-[1.03] transition font-medium"
//           >
//             Go to QnA
//           </Link>

//           <Link
//             to="/about"
//             className="px-7 py-3 rounded-xl border border-[#384b74] hover:border-[#5576c7] text-[#BFD9FF] hover:text-white hover:scale-[1.03] transition font-medium"
//           >
//             About BharatLex AI
//           </Link>
//         </motion.div>

//         {/* Glass Stats (unchanged animation) */}
//         <motion.div
//           initial={{ opacity: 0, y: 60 }}
//           animate={{ opacity: 1, y: 0 }}
//           transition={{ duration: 1.3, delay: 0.6 }}
//           className="flex flex-wrap justify-center gap-6"
//         >
//           {[
//             ["1,200+", "Documents processed"],
//             ["99%", "Relevant retrieval (est.)"],
//             ["0", "External uploads"],
//           ].map(([value, label], idx) => (
//             <div
//               key={idx}
//               className="backdrop-blur-xl bg-white/5 border border-white/10 rounded-2xl px-8 py-5 text-center shadow-md hover:shadow-blue-500/10 transition"
//             >
//               <p className="text-3xl font-bold text-[#BFD9FF]">{value}</p>
//               <p className="text-gray-400 text-sm mt-1">{label}</p>
//             </div>
//           ))}
//         </motion.div>

//         {/* Testimonial */}
//         <motion.p
//           initial={{ opacity: 0 }}
//           animate={{ opacity: 1 }}
//           transition={{ duration: 1.4, delay: 0.9 }}
//           className="text-gray-400 italic mt-12 max-w-xl mx-auto text-sm"
//         >
//           “Saved hours in contract review — fast answers, trustworthy sources.”
//         </motion.p>
//       </section>

//       {/* KEY FEATURES SECTION (unchanged animation logic) */}
//       <section
//         id="features"
//         className="py-32 w-full"
//         style={{
//           background: `
//             linear-gradient(180deg, #050B17 0%, #07162C 50%, #0A1F3A 100%)
//           `,
//         }}
//       >
//         <motion.h2
//           className="text-4xl font-semibold text-center mb-20 text-[#BFD9FF]"
//           initial={{ opacity: 0, y: 60 }}
//           whileInView={{ opacity: 1, y: 0 }}
//           transition={{ duration: 1.0 }}
//           viewport={{ once: true }}
//         >
//           Key Features
//         </motion.h2>

//         <div className="max-w-6xl mx-auto grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-10 px-6">
//           {[
//             ["Upload Documents", "Instant parsing for legal PDF files."],
//             ["Ask Questions", "Query in plain legal language."],
//             ["Fast Results", "Retrieve and synthesize context quickly."],
//             ["Secure by Design", "All processing remains local."],
//           ].map(([title, desc], index) => (
//             <motion.div
//               key={index}
//               className="p-6 rounded-2xl bg-[#0F1C3F]/40 border border-white/10 backdrop-blur-md text-center shadow-md hover:shadow-blue-500/10 hover:scale-[1.03] transition"
//               initial={{ opacity: 0, y: 80 }}
//               whileInView={{ opacity: 1, y: 0 }}
//               transition={{ duration: 1.0, delay: index * 0.2 }}
//               viewport={{ once: true }}
//             >
//               <h3 className="text-lg font-semibold text-[#BFD9FF] mb-2">{title}</h3>
//               <p className="text-gray-300 text-sm leading-relaxed">{desc}</p>
//             </motion.div>
//           ))}
//         </div>
//       </section>
//     </div>
//   );
// }

// export default Home;
