// import React, { useState, useRef, useEffect } from 'react';
// import { MessageSquare, Send, Loader2, Bot, User } from 'lucide-react';

// // Sub-Component for rendering a single message
// const Message = ({ msg }) => {
//     const isBot = msg.sender === 'ai' || msg.sender === 'system';
//     const senderIcon = isBot ? <Bot size={20} /> : <User size={20} />;
//     const iconClasses = isBot ? 'bg-indigo-50 text-indigo-600' : 'bg-indigo-700 text-white';
//     const bubbleClasses = isBot 
//         ? 'bg-indigo-100 text-indigo-900 border border-indigo-200 self-start rounded-br-xl' 
//         : 'bg-indigo-600 text-white self-end rounded-bl-xl shadow-md';
    
//     // Simple Markdown parsing for bold text (**)
//     const content = msg.text.split('**').map((segment, index) =>
//         index % 2 === 1 ? <strong key={index}>{segment}</strong> : <React.Fragment key={index}>{segment}</React.Fragment>
//     );

//     return (
//         <div className={`flex w-full ${isBot ? 'justify-start' : 'justify-end'}`}>
//             <div className={`flex items-start max-w-xs sm:max-w-md ${isBot ? 'flex-row' : 'flex-row-reverse'}`}>
//                 <div className={`p-2 rounded-full ${iconClasses} ${isBot ? 'mr-2' : 'ml-2'} shadow-sm flex-shrink-0`}>
//                     {senderIcon}
//                 </div>
//                 <div className={`p-3 rounded-2xl max-w-full ${bubbleClasses}`}>
//                     <p className="text-sm leading-relaxed">{content}</p>
//                 </div>
//             </div>
//         </div>
//     );
// };


// function QAChat({ docId, file, messages, setMessages, loading, setLoading, error, setError, sendQuestionToChat }) {
    
//     const [question, setQuestion] = useState("");
//     const messagesEndRef = useRef(null);

//     // Effect for auto-scrolling to the bottom of the chat
//     useEffect(() => {
//         messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
//     }, [messages]);

//     // const handleAsk = async (e) => {
//     //     e.preventDefault();
//     //     if (!docId || !question.trim()) return;

//     //     const userQuestion = question.trim();
//     //     const userMessage = { sender: "user", text: userQuestion, id: Date.now() };
        
//     //     setMessages((prev) => [...prev, userMessage]);
//     //     setQuestion("");
//     //     setLoading(true);
//     //     setError(null);

//     //     try {
//     //         const data = await sendQuestionToChat(docId, userQuestion);
//     //         const aiMessage = { sender: "ai", text: data.answer, id: Date.now() + 1 };
            
//     //         setMessages((prev) => [...prev, aiMessage]);
//     //     } catch (err) {
//     //         setError(err.message);
//     //     } finally {
//     //         setLoading(false);
//     //     }
//     // };

//     const handleAsk = async (e) => {
//         console.log("Handle ask triggered");
//   e.preventDefault();
//   if (loading || !docId || !question.trim()) return; // prevents re-entry

//   const userQuestion = question.trim();
//   const userMessage = { sender: "user", text: userQuestion, id: Date.now() };

//   setMessages((prev) => [...prev, userMessage]);
//   setQuestion("");
//   setLoading(true);
//   setError(null);

//   try {
//     const data = await sendQuestionToChat(docId, userQuestion);
//     const aiMessage = { sender: "ai", text: data.answer, id: Date.now() + 1 };
//     setMessages((prev) => [...prev, aiMessage]);
//   } catch (err) {
//     setError(err.message);
//   } finally {
//     setLoading(false);
//   }
// };


//     return (
//         <div className="flex flex-col h-full">
//             {/* Chat Header */}
//             <header className="p-4 bg-indigo-600 text-white shadow-md flex items-center justify-between">
//                 <h1 className="text-xl font-bold flex items-center">
//                     <MessageSquare className="mr-2 h-5 w-5" />
//                     Chat with Document
//                 </h1>
//                 <div className="text-sm font-medium bg-indigo-700/50 p-1.5 rounded-full px-3">
//                     <span className="text-green-200 truncate max-w-[150px]">{file?.name || "Document Analyzed"}</span>
//                 </div>
//             </header>

//             {/* Chat Messages Container */}
//             <div className="flex-grow p-4 space-y-4 overflow-y-auto bg-gray-50">
//                 {messages.map((msg) => (
//                     <Message key={msg.id} msg={msg} />
//                 ))}

//                 {/* Loading Indicator */}
//                 {loading && (
//                     <div className="flex justify-start w-full">
//                         <div className="flex items-start max-w-xs sm:max-w-md">
//                             <div className="p-2 rounded-full bg-indigo-50 text-indigo-600 mr-2 shadow-sm flex-shrink-0">
//                                 <Bot size={20} className="animate-pulse" />
//                             </div>
//                             <div className="p-3 rounded-2xl bg-indigo-100 text-indigo-900 border border-indigo-200 rounded-br-xl">
//                                 <Loader2 className="h-4 w-4 text-indigo-600 animate-spin inline mr-2" />
//                                 <span className="text-sm leading-relaxed">AI is synthesizing response...</span>
//                             </div>
//                         </div>
//                     </div>
//                 )}
//                  <div ref={messagesEndRef} />
//             </div>
            
//             {/* Chat Input */}
//             <div className="p-4 border-t border-gray-200 bg-white">
//                 {error && <p className="text-red-500 text-center mb-2">{error}</p>}
//                 <form onSubmit={handleAsk} className="flex items-center space-x-3">
//                     <input
//                         type="text"
//                         value={question}
//                         onChange={(e) => setQuestion(e.target.value)}
//                         placeholder="Ask a legal question about the document..."
//                         className="flex-grow p-3 border border-gray-300 rounded-full focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition duration-150 shadow-inner"
//                         disabled={loading}
//                     />
//                     <button
//                         type="submit"
//                         className="p-3 bg-indigo-600 text-white rounded-full shadow-lg hover:bg-indigo-700 transition duration-150 disabled:bg-indigo-400 disabled:shadow-none"
//                         disabled={loading || !question.trim()}
//                     >
//                         <Send size={24} />
//                     </button>
//                 </form>
//             </div>
//         </div>
//     );
// }

// export default QAChat;