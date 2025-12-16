// // // // import React, { useState, useRef } from "react";

// // // // const QnAPage = () => {
// // // //   const [file, setFile] = useState(null);
// // // //   const [docId, setDocId] = useState(null);
// // // //   const [messages, setMessages] = useState([]);
// // // //   const [input, setInput] = useState("");
// // // //   const messagesEndRef = useRef(null);

// // // //   const handleFileChange = (e) => {
// // // //     setFile(e.target.files[0]);
// // // //   };

// // // //   const handleUpload = async () => {
// // // //     if (!file) return alert("Please select a file first!");
// // // //     const formData = new FormData();
// // // //     formData.append("file", file);

// // // //     try {
// // // //       const res = await fetch("http://localhost:8081/upload", {
// // // //         method: "POST",
// // // //         body: formData,
// // // //       });

// // // //       if (!res.ok) throw new Error("Upload failed");
// // // //       const data = await res.json();
// // // //       console.log("Upload response:", data);
// // // //       setDocId(data.doc_id || data.id); // depends on your backend response
// // // //       alert("File uploaded successfully!");
// // // //     } catch (error) {
// // // //       console.error("Error uploading file:", error);
// // // //     }
// // // //   };

// // // //   const handleSend = async (e) => {
// // // //     e.preventDefault();
// // // //     if (!input.trim()) return;
// // // //     if (!docId) return alert("Upload a document first!");

// // // //     const userMessage = { sender: "user", text: input };
// // // //     setMessages((prev) => [...prev, userMessage]);
// // // //     setInput("");

// // // //     try {
// // // //       const res = await fetch("http://localhost:8081/chat", {
// // // //         method: "POST",
// // // //         headers: { "Content-Type": "application/json" },
// // // //         body: JSON.stringify({ doc_id: docId, question: input }),
// // // //       });

// // // //       if (!res.ok) throw new Error("Chat request failed");
// // // //       const data = await res.json();
// // // //       console.log(data)

// // // //       const botMessage = { sender: "bot", text: data.answer || "No response" };
// // // //       setMessages((prev) => [...prev, botMessage]);
// // // //     } catch (error) {
// // // //       console.error("Error in chat:", error);
// // // //       const botMessage = { sender: "bot", text: "Error contacting server." };
// // // //       setMessages((prev) => [...prev, botMessage]);
// // // //     }
// // // //   };

// // // //   return (
// // // //     <div style={styles.container}>
// // // //       <h2>📚 Document Q&A Chatbot</h2>

// // // //       {/* Upload Section */}
// // // //       <div style={styles.uploadBox}>
// // // //         <input type="file" onChange={handleFileChange} />
// // // //         <button onClick={handleUpload}>Upload</button>
// // // //       </div>

// // // //       {/* Chat Section */}
// // // //       <div style={styles.chatBox}>
// // // //         {messages.map((msg, idx) => (
// // // //           <div
// // // //             key={idx}
// // // //             style={{
// // // //               ...styles.message,
// // // //               alignSelf: msg.sender === "user" ? "flex-end" : "flex-start",
// // // //               background: msg.sender === "user" ? "#DCF8C6" : "#F1F0F0",
// // // //             }}
// // // //           >
// // // //             {msg.text}
// // // //           </div>
// // // //         ))}
// // // //         <div ref={messagesEndRef} />
// // // //       </div>

// // // //       {/* Input Section */}
// // // //       <div style={styles.inputBox}>
// // // //         <input
// // // //           type="text"
// // // //           value={input}
// // // //           placeholder="Ask a question..."
// // // //           onChange={(e) => setInput(e.target.value)}
// // // //           onKeyDown={(e) => e.key === "Enter" && handleSend()}
// // // //         />
// // // //         <button onClick={handleSend}>Send</button>
// // // //       </div>
// // // //     </div>
// // // //   );
// // // // };

// // // // // Basic styling
// // // // const styles = {
// // // //   container: {
// // // //     display: "flex",
// // // //     flexDirection: "column",
// // // //     alignItems: "center",
// // // //     padding: 20,
// // // //     height: "100vh",
// // // //     backgroundColor: "#f8f9fa",
// // // //   },
// // // //   uploadBox: {
// // // //     marginBottom: 20,
// // // //   },
// // // //   chatBox: {
// // // //     flex: 1,
// // // //     width: "100%",
// // // //     maxWidth: 600,
// // // //     backgroundColor: "white",
// // // //     border: "1px solid #ddd",
// // // //     borderRadius: 10,
// // // //     padding: 10,
// // // //     overflowY: "auto",
// // // //     marginBottom: 10,
// // // //     display: "flex",
// // // //     flexDirection: "column",
// // // //     gap: 8,
// // // //   },
// // // //   inputBox: {
// // // //     display: "flex",
// // // //     gap: 10,
// // // //     width: "100%",
// // // //     maxWidth: 600,
// // // //   },
// // // //   message: {
// // // //     padding: 10,
// // // //     borderRadius: 10,
// // // //     maxWidth: "80%",
// // // //     wordWrap: "break-word",
// // // //   },
// // // // };

// // // // export default QnAPage;








// // // // // import React, { useState, useRef, useEffect } from "react";

// // // // // const QnAPage = () => {
// // // // //   const [file, setFile] = useState(null);
// // // // //   const [docId, setDocId] = useState(null);
// // // // //   const [messages, setMessages] = useState([]);
// // // // //   const [input, setInput] = useState("");
// // // // //   const messagesEndRef = useRef(null);

// // // // //   const handleFileChange = (e) => {
// // // // //     setFile(e.target.files[0]);
// // // // //   };

// // // // //   const handleUpload = async () => {
// // // // //     if (!file) return alert("Please select a file first!");
// // // // //     const formData = new FormData();
// // // // //     formData.append("file", file);

// // // // //     try {
// // // // //       const res = await fetch("http://localhost:8081/upload", {
// // // // //         method: "POST",
// // // // //         body: formData,
// // // // //       });

// // // // //       if (!res.ok) throw new Error("Upload failed");
// // // // //       const data = await res.json();
// // // // //       setDocId(data.doc_id || data.id);
// // // // //     } catch (error) {
// // // // //       console.error("Error uploading file:", error);
// // // // //     }
// // // // //   };

// // // // //   const handleSend = async (e) => {
// // // // //     e.preventDefault();
// // // // //     if (!input.trim()) return;
// // // // //     if (!docId) return alert("Upload a document first!");

// // // // //     const userMessage = { sender: "user", text: input };
// // // // //     setMessages((prev) => [...prev, userMessage]);
// // // // //     setInput("");

// // // // //     try {
// // // // //       const res = await fetch("http://localhost:8081/chat", {
// // // // //         method: "POST",
// // // // //         headers: { "Content-Type": "application/json" },
// // // // //         body: JSON.stringify({ doc_id: docId, question: input }),
// // // // //       });

// // // // //       if (!res.ok) throw new Error("Chat request failed");
// // // // //       const data = await res.json();
// // // // //       const botMessage = { sender: "bot", text: data.answer || "No response" };
// // // // //       setMessages((prev) => [...prev, botMessage]);
// // // // //     } catch (error) {
// // // // //       console.error("Error in chat:", error);
// // // // //       setMessages((prev) => [...prev, { sender: "bot", text: "Error contacting server." }]);
// // // // //     }
// // // // //   };

// // // // //   useEffect(() => {
// // // // //     messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
// // // // //   }, [messages]);

// // // // //   return (
// // // // //     <div className="min-h-screen w-full flex flex-col items-center px-4 py-10 text-white"
// // // // //       style={{
// // // // //         background: `
// // // // //           radial-gradient(circle at 50% 0%, rgba(60,120,200,0.25), rgba(3,7,18,1) 70%)
// // // // //         `,
// // // // //       }}
// // // // //     >

// // // // //       {/* Title */}
// // // // //       <h1 className="text-4xl font-bold mb-6">
// // // // //         Chat with Your <span className="text-blue-400">Document</span>
// // // // //       </h1>

// // // // //       {/* Upload Box */}
// // // // //       <div className="bg-white/5 backdrop-blur-md border border-white/10 rounded-xl p-6 w-full max-w-lg text-center mb-6">
// // // // //         <input type="file" onChange={handleFileChange}
// // // // //           className="mb-3 text-sm"
// // // // //         />
// // // // //         <button
// // // // //           onClick={handleUpload}
// // // // //           className="px-6 py-2 bg-blue-600 hover:bg-blue-700 transition rounded-lg shadow-lg"
// // // // //         >
// // // // //           Upload & Analyze
// // // // //         </button>
// // // // //       </div>

// // // // //       {/* Chat Box */}
// // // // //       <div className="flex flex-col w-full max-w-2xl h-[65vh] bg-white/5 backdrop-blur-md border border-white/10 rounded-xl p-4 overflow-y-auto space-y-4">
// // // // //         {messages.map((msg, index) => (
// // // // //           <div
// // // // //             key={index}
// // // // //             className={`max-w-[75%] px-4 py-3 rounded-xl shadow-md ${
// // // // //               msg.sender === "user"
// // // // //                 ? "bg-blue-600 text-white self-end"
// // // // //                 : "bg-white/10 border border-white/10 text-gray-200 self-start"
// // // // //             }`}
// // // // //           >
// // // // //             {msg.text}
// // // // //           </div>
// // // // //         ))}
// // // // //         <div ref={messagesEndRef} />
// // // // //       </div>

// // // // //       {/* Input */}
// // // // //       <form
// // // // //         onSubmit={handleSend}
// // // // //         className="mt-4 w-full max-w-2xl flex gap-3"
// // // // //       >
// // // // //         <input
// // // // //           type="text"
// // // // //           value={input}
// // // // //           placeholder="Ask something about your document..."
// // // // //           onChange={(e) => setInput(e.target.value)}
// // // // //           className="flex-grow px-4 py-3 bg-white/10 border border-white/10 rounded-xl backdrop-blur-md text-white focus:outline-none focus:border-blue-400"
// // // // //         />
// // // // //         <button
// // // // //           type="submit"
// // // // //           className="px-6 py-3 bg-blue-600 hover:bg-blue-700 rounded-xl shadow-lg transition"
// // // // //         >
// // // // //           Send
// // // // //         </button>
// // // // //       </form>
// // // // //     </div>
// // // // //   );
// // // // // };

// // // // // export default QnAPage;



// // // finallyl
// // import React, { useState, useRef, useEffect } from "react";
// // import { motion, AnimatePresence } from "framer-motion";

// // const QnAPage = () => {
// //   const [file, setFile] = useState(null);
// //   const [docId, setDocId] = useState(null);
// //   const [messages, setMessages] = useState([]);
// //   const [input, setInput] = useState("");
// //   const [loading, setLoading] = useState(false);

// //   const messagesEndRef = useRef(null);

// //  useEffect(() => {
// //   if (messages.length > 0) {
// //     messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
// //   }
// // }, [messages]);


// //   const handleFileChange = (e) => setFile(e.target.files[0]);

// //   const handleUpload = async () => {
// //     if (!file) return alert("Please select a file first!");
// //     const formData = new FormData();
// //     formData.append("file", file);

// //     setLoading(true);

// //     try {
// //       const res = await fetch("http://localhost:8081/upload", {
// //         method: "POST",
// //         body: formData,
// //       });

// //       if (!res.ok) throw new Error("Upload failed");
// //       const data = await res.json();
// //       setDocId(data.doc_id);
// //     } catch (err) {
// //       alert("Error uploading file.");
// //     }
// //     setLoading(false);
// //   };

// //   const handleSend = async () => {
// //     if (!input.trim()) return;
// //     if (!docId) return alert("Upload a document first!");

// //     const userMessage = { sender: "user", text: input };
// //     setMessages((prev) => [...prev, userMessage]);
// //     setInput("");
// //     setLoading(true);

// //     try {
// //       const res = await fetch("http://localhost:8081/chat", {
// //         method: "POST",
// //         headers: { "Content-Type": "application/json" },
// //         body: JSON.stringify({ doc_id: docId, question: input }),
// //       });

// //       const data = await res.json();
// //       console.log(data)
// //       const botMessage = { sender: "bot", text: data.answer || "..." };
// //       setMessages((prev) => [...prev, botMessage]);
// //     } catch {
// //       setMessages((prev) => [...prev, { sender: "bot", text: "Error contacting server." }]);
// //     }
// //     setLoading(false);
// //   };

// //   return (
// //     <div className="min-h-screen w-full flex flex-col items-center px-4 bg-[#030509] text-white"
// //       style={{
// //         paddingTop: '120px',
// //        background: `
// //     radial-gradient(circle at 50% -20%, rgba(60,120,255,0.15), rgba(3,7,18,1) 75%),
// //     linear-gradient(to bottom, rgba(3,7,18,1), #050B17 100%)
// //   `,
// //       }}
// //     >
// //       {/* Title */}
// //       <h1 className="text-4xl pt-25 font-extrabold mb-8">
// //         Chat with Your <span className="text-blue-400">Document</span>
// //       </h1>

// //       {/* Upload Panel */}
// //       <motion.div
// //         className="backdrop-blur-xl bg-white/5 border border-white/10 rounded-2xl px-6 py-4 shadow-lg mb-8 flex gap-4 items-center"
// //         whileHover={{ scale: 1.02, borderColor: "rgba(147,197,253,0.4)" }}
// //       >
// //         <input type="file" onChange={handleFileChange} className="text-sm" />
// //         <button
// //           onClick={handleUpload}
// //           className="px-5 py-2 bg-blue-600 hover:bg-blue-700 rounded-lg transition shadow-lg"
// //         >
// //           {loading ? "Uploading..." : "Upload & Analyze"}
// //         </button>
// //       </motion.div>

// //       {/* Chat Window */}
// //       <div  className="w-full max-w-3xl h-[65vh] overflow-y-auto 
// //   bg-white/10 border border-blue-500/20 rounded-3xl 
// //   backdrop-blur-2xl shadow-[0_0_40px_rgba(0,70,255,0.12)] 
// //   p-6 flex flex-col gap-4 transition-all"
// //   style={{
// //     boxShadow: "0 0 60px rgba(0, 80, 255, 0.18) inset, 0 0 30px rgba(0,0,0,0.6)"
// //   }}
// //   >
// //         <AnimatePresence>
// //           {messages.map((msg, idx) => (
// //             <motion.div
// //               key={idx}
// //               initial={{ opacity: 0, y: 25 }}
// //               animate={{ opacity: 1, y: 0 }}
// //               exit={{ opacity: 0 }}
// //               className={`max-w-[80%] px-4 py-3 rounded-2xl text-sm leading-relaxed ${
// //                 msg.sender === "user"
// //                   ? "bg-blue-600/80 self-end shadow-blue-500/30 shadow-md"
// //                   : "bg-white/10 border border-white/10 self-start"
// //               }`}
// //             >
// //               {msg.text}
// //             </motion.div>
// //           ))}
// //         </AnimatePresence>

// //         {/* Typing Animation */}
// //         {loading && (
// //           <div className="text-blue-300 text-sm italic animate-pulse">BharatLex AI is thinking...</div>
// //         )}

// //         <div ref={messagesEndRef} />
// //       </div>

// //       {/* Input Box */}
// //       <div className="w-full max-w-3xl flex gap-3 mt-4">
// //         <input
// //           type="text"
// //           value={input}
// //           onChange={(e) => setInput(e.target.value)}
// //           onKeyDown={(e) => e.key === "Enter" && handleSend()}
// //           placeholder="Ask something about your document..."
// //           className="flex-1 px-4 py-3 bg-white/10 border border-white/10 rounded-xl backdrop-blur-md focus:outline-none focus:border-blue-400/50 transition"
// //         />
// //         <button
// //           onClick={handleSend}
// //           className="px-6 py-3 bg-blue-600 hover:bg-blue-700 rounded-xl shadow-lg transition"
// //         >
// //           Send
// //         </button>
// //       </div>
// //     </div>
// //   );
// // };

// // export default QnAPage;





// import React, { useState, useRef, useEffect } from "react";
// import { motion, AnimatePresence } from "framer-motion";

// const QnAPage = () => {
//   const [file, setFile] = useState(null);
//   const [docId, setDocId] = useState(null);
//   const [messages, setMessages] = useState([]);
//   const [input, setInput] = useState("");
//   const [loading, setLoading] = useState(false);

//   const messagesEndRef = useRef(null);

//   // Smooth scroll only when messages update
//   useEffect(() => {
//     messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
//   }, [messages]);

//   const handleFileChange = (e) => setFile(e.target.files[0]);

//   const handleUpload = async () => {
//     if (!file) return alert("Please select a file first!");
//     const formData = new FormData();
//     formData.append("file", file);

//     setLoading(true);
//     try {
//       const res = await fetch("http://localhost:8081/upload", {
//         method: "POST",
//         body: formData,
//       });
//       if (!res.ok) throw new Error("Upload failed");
//       const data = await res.json();
//       setDocId(data.doc_id);
//     } catch {
//       alert("Error uploading file.");
//     }
//     setLoading(false);
//   };

//   // const handleSend = async () => {
//   //   console.log("handlesend called");
//   //   if (loading) return; // prevents double send
//   //   if (!input.trim()) return;
//   //   if (!docId) return alert("Upload a document first!");

//   //   const userMessage = { sender: "user", text: input };
//   //   setMessages((prev) => [...prev, userMessage]);
//   //   setInput("");
//   //   setLoading(true);

//   //   try {
//   //     const res = await fetch("http://localhost:8081/chat", {
//   //       method: "POST",
//   //       headers: { "Content-Type": "application/json" },
//   //       body: JSON.stringify({ doc_id: docId, question: input }),
//   //     });
//   //     const data = await res.json();
//   //     console.log(data);
//   //     const botMessage = { sender: "bot", text: data.answer || "..." };
//   //     setMessages((prev) => [...prev, botMessage]);
//   //   } catch {
//   //     setMessages((prev) => [
//   //       ...prev,
//   //       { sender: "bot", text: "Error contacting server." },
//   //     ]);
//   //   }
//   //   setLoading(false);
//   // };
//   const handleSend = async () => {
//   if (!input.trim()) return;
//   if (!docId) return alert("Upload a document first!");

//   const question = input.trim();
//   setInput("");

//   // Add user message exactly once
//   setMessages(prev => [...prev, { sender: "user", text: question }]);

//   setLoading(true);

//   let answer = "...";

//   try {
//     const res = await fetch("http://localhost:8081/chat", {
//       method: "POST",
//       headers: { "Content-Type": "application/json" },
//       body: JSON.stringify({ doc_id: docId, question }),
//     });

//     const data = await res.json();
//     answer = data.answer ?? "...";
//   } catch (err) {
//     answer = "Error contacting server.";
//   }

//   // Add bot reply exactly once
//   setMessages(prev => [...prev, { sender: "bot", text: answer }]);

//   setLoading(false);
// };



//   return (
//     <div
//       className="min-h-screen w-full flex flex-col items-center px-4 text-white"
//       style={{
//         paddingTop: "130px",
//         background: `
//           radial-gradient(circle at 50% -20%, rgba(60,120,255,0.15), rgba(3,7,18,1) 75%),
//           linear-gradient(to bottom, rgba(3,7,18,1), #050B17 100%)
//         `,
//       }}
//     >
//       <h1 className="text-4xl font-extrabold mb-8">
//         Chat with Your <span className="text-blue-400">Document</span>
//       </h1>

//       {/* Upload Box */}
//       <motion.div
//         className="backdrop-blur-xl bg-white/5 border border-white/10 rounded-2xl px-6 py-4 shadow-lg mb-8 flex gap-4 items-center"
//         whileHover={{ scale: 1.02 }}
//       >
//         <input type="file" onChange={handleFileChange} className="text-sm" />
//         <button
//           type="button"
//           onClick={handleUpload}
//           className="px-5 py-2 bg-blue-600 hover:bg-blue-700 rounded-lg transition shadow-lg"
//         >
//           {loading ? "Uploading..." : "Upload & Analyze"}
//         </button>
//       </motion.div>

//       {/* Chat */}
//       <div
//         className="w-full max-w-3xl h-[65vh] overflow-y-auto bg-white/10 border border-blue-500/20 rounded-3xl backdrop-blur-2xl p-6 flex flex-col gap-4"
//         style={{
//           boxShadow: "0 0 60px rgba(0, 80, 255, 0.18) inset, 0 0 30px rgba(0,0,0,0.6)",
//         }}
//       >
//         <AnimatePresence>
//           {messages.map((msg, idx) => (
//             <motion.div
//               key={idx}
//               initial={{ opacity: 0, y: 25 }}
//               animate={{ opacity: 1, y: 0 }}
//               exit={{ opacity: 0 }}
//               className={`max-w-[80%] px-4 py-3 rounded-2xl text-sm leading-relaxed ${
//                 msg.sender === "user"
//                   ? "bg-blue-600/80 self-end shadow-blue-500/30 shadow-md"
//                   : "bg-white/10 border border-white/10 self-start"
//               }`}
//             >
//               {msg.text}
//             </motion.div>
//           ))}
//         </AnimatePresence>

//         {loading && (
//           <div className="text-blue-300 text-sm italic animate-pulse">
//             BharatLex AI is thinking...
//           </div>
//         )}

//         <div ref={messagesEndRef} />
//       </div>

//       {/* Input */}
//       <div className="w-full max-w-3xl flex gap-3 mt-4">
//         {/* <input
//           type="text"
//           value={input}
//           placeholder="Ask something..."
//           className="flex-1 px-4 py-3 bg-white/10 border border-white/10 rounded-xl backdrop-blur-md focus:outline-none focus:border-blue-400/50 transition"
//           onChange={(e) => setInput(e.target.value)}
//           onKeyDown={(e) => {
//             if (e.key === "Enter") {
//               e.preventDefault();
//               handleSend();
//             }
//           }}
//         />
//         <button
//           type="button"
//           onClick={handleSend}
//           className="px-6 py-3 bg-blue-600 hover:bg-blue-700 rounded-xl shadow-lg transition"
//         >
//           Send
//         </button> */}
//         <form
//   onSubmit={handleSend}
//   className="w-full max-w-3xl flex gap-3 mt-4"
// >
//   <input
//     type="text"
//     value={input}
//     onChange={(e) => setInput(e.target.value)}
//     placeholder="Ask something about your document..."
//     className="flex-1 px-4 py-3 bg-white/10 border border-white/10 rounded-xl backdrop-blur-md focus:outline-none focus:border-blue-400/50 transition"
//   />
//   <button
//     type="submit"
//     className="px-6 py-3 bg-blue-600 hover:bg-blue-700 rounded-xl shadow-lg transition"
//   >
//     Send
//   </button>
// </form>

//       </div>
//     </div>
//   );
// };

// export default QnAPage;



import React, { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";

const QnAPage = () => {
  const [file, setFile] = useState(null);
  const [docId, setDocId] = useState(null);
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);

  const messagesEndRef = useRef(null);

  // Scroll down on new message
  useEffect(() => {
    if (messages.length > 0) {
      messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
    }
  }, [messages]);

  const handleFileChange = (e) => setFile(e.target.files[0]);

  const handleUpload = async () => {
    if (!file) return alert("Please select a file first!");

    const formData = new FormData();
    formData.append("file", file);

    setLoading(true);
    try {
      const res = await fetch("http://localhost:8081/upload", {
        method: "POST",
        body: formData,
      });
      if (!res.ok) throw new Error("Upload failed");
      const data = await res.json();
      setDocId(data.doc_id);
    } catch {
      alert("Error uploading file.");
    }
    setLoading(false);
  };

  // const handleSend = async (e) => {
  //   if (e) e.preventDefault(); // STOP page reload
  //   if (!input.trim()) return;
  //   if (!docId) return alert("Upload a document first!");

  //   const question = input.trim();
  //   setInput("");

  //   // User message
  //   setMessages((prev) => [...prev, { sender: "user", text: question }]);
  //   setLoading(true);

  //   let answer = "...";

  //   try {
  //     const res = await fetch("http://localhost:8081/chat", {
  //       method: "POST",
  //       headers: { "Content-Type": "application/json" },
  //       body: JSON.stringify({ doc_id: docId, question }),
  //     });

  //     const data = await res.json();
  //     answer = data.answer ?? "...";
  //   } catch {
  //     answer = "Error contacting server.";
  //   }

  //   // Bot reply
  //   setMessages((prev) => [...prev, { sender: "bot", text: answer }]);
  //   setLoading(false);
  // };
const handleSend = async () => {
  if (loading) return;            // prevents double-fire
  if (!input.trim()) return;
  if (!docId) return alert("Upload a document first!");

  const question = input.trim();
  setInput("");

  setMessages(prev => [...prev, { sender: "user", text: question }]);
  setLoading(true);

  let answer = "…";
  try {
    const res = await fetch("http://localhost:8081/chat", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ doc_id: docId, question }),
    });
    const data = await res.json();
    answer = data.answer ?? "…";
  } catch {
    answer = "Error contacting server.";
  }

  setMessages(prev => [...prev, { sender: "bot", text: answer }]);
  setLoading(false);
};

  return (
    <div
      className="min-h-screen w-full flex flex-col items-center px-4 text-white"
      style={{
        paddingTop: "130px",
        background: `
          radial-gradient(circle at 50% -20%, rgba(60,120,255,0.15), rgba(3,7,18,1) 75%),
          linear-gradient(to bottom, rgba(3,7,18,1), #050B17 100%)
        `,
      }}
    >
      <h1 className="text-4xl font-extrabold mb-8">
        Chat with Your <span className="text-blue-400">Document</span>
      </h1>

      {/* Upload Box */}
      <motion.div
        className="backdrop-blur-xl bg-white/5 border border-white/10 rounded-2xl px-6 py-4 shadow-lg mb-8 flex gap-4 items-center"
        whileHover={{ scale: 1.02 }}
      >
        <input type="file" onChange={handleFileChange} className="text-sm" />
        <button
          type="button"
          onClick={handleUpload}
          className="px-5 py-2 bg-blue-600 hover:bg-blue-700 rounded-lg transition shadow-lg"
        >
          {loading ? "Uploading..." : "Upload & Analyze"}
        </button>
      </motion.div>

      {/* Chat Window */}
      <div
        className="w-full max-w-3xl h-[65vh] overflow-y-auto bg-white/10 border border-blue-500/20 rounded-3xl backdrop-blur-2xl p-6 flex flex-col gap-4"
        style={{
          boxShadow:
            "0 0 60px rgba(0, 80, 255, 0.18) inset, 0 0 30px rgba(0,0,0,0.6)",
        }}
      >
        <AnimatePresence>
          {messages.map((msg, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 25 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              className={`max-w-[80%] px-4 py-3 rounded-2xl text-sm leading-relaxed ${
                msg.sender === "user"
                  ? "bg-blue-600/80 self-end shadow-blue-500/30 shadow-md"
                  : "bg-white/10 border border-white/10 self-start"
              }`}
            >
              {msg.text}
            </motion.div>
          ))}
        </AnimatePresence>

        {loading && (
          <div className="text-blue-300 text-sm italic animate-pulse">
            BharatLex AI is thinking...
          </div>
        )}

        <div ref={messagesEndRef} />
      </div>

      <div className="w-full max-w-3xl flex gap-3 mt-4">
  <input
    type="text"
    value={input}
    onChange={(e) => setInput(e.target.value)}
    onKeyDown={(e) => e.key === "Enter" && handleSend()}
    placeholder="Ask something about your document..."
    className="flex-1 px-4 py-3 bg-white/10 border border-white/10 rounded-xl backdrop-blur-md focus:outline-none focus:border-blue-400/50 transition"
  />
  <button
    onClick={handleSend}
    className="px-6 py-3 bg-blue-600 hover:bg-blue-700 rounded-xl shadow-lg transition"
  >
    Send
  </button>
</div>

    </div>
  );
};

export default QnAPage;
