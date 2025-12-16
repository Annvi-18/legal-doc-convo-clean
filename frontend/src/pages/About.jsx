// import React from 'react';

// function About(){
//     return (
//         <div className="page-container">
//             <section className="card full-card subtle-animate">
//                 <h2 className="card-title">About BharatLex AI</h2>
//                 <p className="card-lead">BharatLex AI is an experimental legal Q&A assistant focused on making legal documents quickly searchable and answerable. Upload case files, contracts or notes — the system builds an index and uses it to answer targeted questions citing source passages.</p>
//                 <p style={{color:'var(--muted)', marginTop:'0.6rem'}}>This prototype is intended for evaluation and research. For production use, review storage, access controls, and legal compliance before deployment.</p>
//             </section>

//             <section className="card full-card subtle-animate">
//                 <h3 className="card-title">Our Mission</h3>
//                 <p className="card-lead">Make legal research faster and more accessible by surfacing precise answers from your documents.</p>

//                 <div className="mission-grid">
//                     <div className="mission-card">
//                         <h5>Speed</h5>
//                         <p>Retrieve answers in seconds so legal teams can move faster.</p>
//                     </div>
//                     <div className="mission-card">
//                         <h5>Accuracy</h5>
//                         <p>Provide concise, sourced answers that point back to original text.</p>
//                     </div>
//                     <div className="mission-card">
//                         <h5>Privacy</h5>
//                         <p>Keep document processing under your control and minimize external exposure.</p>
//                     </div>
//                     <div className="mission-card">
//                         <h5>Usability</h5>
//                         <p>Deliver an approachable, usable interface for lawyers and researchers.</p>
//                     </div>
//                 </div>
//             </section>

//             <section className="card full-card subtle-animate">
//                 <h3 className="card-title">Who Uses BharatLex AI</h3>
//                 <div className="use-cases">
//                     <div className="use-card">
//                         <h5>Law Firms</h5>
//                         <p>Accelerate due diligence and discovery with quick, referenced answers.</p>
//                     </div>
//                     <div className="use-card">
//                         <h5>In-house Counsel</h5>
//                         <p>Search contracts and internal policies to resolve questions fast.</p>
//                     </div>
//                     <div className="use-card">
//                         <h5>Legal Researchers</h5>
//                         <p>Survey large document sets and extract the most relevant passages.</p>
//                     </div>
//                     <div className="use-card">
//                         <h5>Students & Educators</h5>
//                         <p>Study case material and get clear explanations sourced from the text.</p>
//                     </div>
//                 </div>
//             </section>
//         </div>
//     );
// }

// export default About;



import React from "react";
import { motion } from "framer-motion";

function About() {
  return (
    <div className="min-h-screen bg-[#030509] text-white flex flex-col items-center">

      {/* HERO / INTRO */}
      <section
        className="w-full flex flex-col items-center text-center px-6 pt-40 pb-24 relative"
        style={{
          background: `
    radial-gradient(circle at 50% 0%, rgba(65,140,220,0.28), rgba(3,7,18,1) 70%),
    linear-gradient(to bottom, #030509 0%, #050B17 45%, #071324 100%)
  `,
        }}
      >
        {/* <div className="absolute inset-0 blur-[140px] bg-blue-700/10 pointer-events-none"></div> */}

        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-[#030509]/60 to-[#030509] pointer-events-none"></div>
<div className="absolute inset-0 pointer-events-none bg-[radial-gradient(ellipse_at_center,transparent_40%,rgba(0,0,0,0.45)_100%)]"></div>


        <motion.h1
          initial={{ opacity: 0, y: 60 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.1, ease: "easeOut" }}
          className="text-4xl md:text-6xl font-extrabold leading-tight"
        >
          About{" "}
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-300 to-blue-500">
            BharatLex AI
          </span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 60 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.3, ease: "easeOut", delay: 0.2 }}
          className="text-gray-300 max-w-2xl mx-auto mt-6 text-lg"
        >
          BharatLex AI accelerates legal understanding by transforming documents into searchable knowledge — securely, locally, and precisely.
        </motion.p>
      </section>

      {/* CONTENT BLOCKS */}
      <section className="max-w-6xl px-6 py-24 space-y-28">

        {/* Problem Statement */}
        <motion.div
          initial={{ opacity: 0, y: 60 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.0 }}
          viewport={{ once: true }}
          className="text-center max-w-3xl mx-auto"
        >
          <h2 className="text-3xl font-bold mb-6 text-blue-300">Why BharatLex Exists</h2>
          <p className="text-gray-300 text-lg leading-relaxed">
            Legal documents are dense, interconnected, and time-consuming to analyze. BharatLex AI accelerates understanding by extracting meaning and delivering context-aware answers — without sending your files to external servers.
          </p>
        </motion.div>

        {/* Glass Feature Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
          {[
            ["Local & Secure", "Documents never leave your device — full control remains with you."],
            ["Context-Aware Answers", "The system reads your document and responds based only on its content."],
            ["Transparent Output", "Every answer references supporting text passages, increasing trust."],
            ["Time Efficient", "Review, analyze, and summarize documents in minutes instead of hours."],
          ].map(([title, desc], index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 70 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 1.0, delay: index * 0.15 }}
              viewport={{ once: true }}
              className="p-6 rounded-2xl bg-white/5 border border-white/10 backdrop-blur-md shadow-lg hover:shadow-blue-500/20 transition"
            >
              <h3 className="text-lg font-semibold text-blue-300 mb-2">{title}</h3>
              <p className="text-gray-300 text-sm leading-relaxed">{desc}</p>
            </motion.div>
          ))}
        </div>

        {/* → NEW SECTION: OUR MISSION */}
        <motion.div
          initial={{ opacity: 0, y: 60 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.0 }}
          viewport={{ once: true }}
          className="text-center"
        >
          <h3 className="text-3xl font-bold text-blue-300 mb-6">Our Mission</h3>
          <p className="text-gray-300 text-lg max-w-3xl mx-auto mb-12">
            Make legal research faster and more accessible by surfacing precise answers from your documents.
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-8">
            {[
              ["Speed", "Retrieve answers in seconds so legal teams can move faster."],
              ["Accuracy", "Provide concise answers linked back to original text."],
              ["Privacy", "Keep processing under your control — no external data sharing."],
              ["Usability", "Designed to be friendly for lawyers, analysts, and researchers."],
            ].map(([title, desc], index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 70 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 1.0, delay: index * 0.15 }}
                viewport={{ once: true }}
                className="p-6 rounded-2xl bg-white/5 border border-white/10 backdrop-blur-md shadow-lg hover:shadow-blue-500/20 transition text-center"
              >
                <h5 className="text-blue-300 font-semibold mb-2">{title}</h5>
                <p className="text-gray-300 text-sm leading-relaxed">{desc}</p>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* → NEW SECTION: WHO USES BHARATLEX */}
        <motion.div
          initial={{ opacity: 0, y: 60 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.0 }}
          viewport={{ once: true }}
          className="text-center"
        >
          <h3 className="text-3xl font-bold text-blue-300 mb-12">Who Uses BharatLex AI</h3>

          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-8">
            {[
              ["Law Firms", "Accelerate due diligence and document review."],
              ["In-house Counsel", "Search internal policies and legal docs instantly."],
              ["Researchers & Analysts", "Extract relevant references quickly."],
              ["Students & Educators", "Study cases with source-backed explanations."],
            ].map(([title, desc], index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 70 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 1.0, delay: index * 0.15 }}
                viewport={{ once: true }}
                className="p-6 rounded-2xl bg-white/5 border border-white/10 backdrop-blur-md shadow-lg hover:shadow-blue-500/20 transition text-center"
              >
                <h5 className="text-blue-300 font-semibold mb-2">{title}</h5>
                <p className="text-gray-300 text-sm leading-relaxed">{desc}</p>
              </motion.div>
            ))}
          </div>
        </motion.div>

      </section>

    </div>
  );
}

export default About;
