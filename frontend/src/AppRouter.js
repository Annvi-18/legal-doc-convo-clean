// import React from 'react';
// import { BrowserRouter, Routes, Route } from 'react-router-dom';
// import Navbar from './components/Navbar';
// import Home from './pages/Home';
// import About from './pages/About';
// import QnAPage from './pages/QnAPage';

// function AppRouter() {
//   return (
//     <BrowserRouter>
//       <div style={{ display: 'flex', flexDirection: 'column', minHeight: '100vh' }}>
//         <Navbar />

//         <main style={{ flex: 1 }}>
//           <Routes>
//             <Route path="/" element={<Home />} />
//             <Route path="/about" element={<About />} />
//             <Route path="/qna" element={<QnAPage />} />
//           </Routes>
//         </main>

//         <footer style={{ backgroundColor: '#1c1c1c', color: 'white', textAlign: 'center', padding: '0.8rem', fontSize: '0.85rem' }}>
//           © 2025 BharatLex AI Legal Assistant — Built for prototyping.
//         </footer>
//       </div>
//     </BrowserRouter>
//   );
// }

// export default AppRouter;


import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Home from './pages/Home';
import About from './pages/About';
import QnAPage from './pages/QnAPage';

function AppRouter() {
  return (
    <BrowserRouter>
      <div className="flex flex-col min-h-screen bg-gray-950 text-white">
        <Navbar />

        <main className="flex-1 px-4 md:px-10 py-6">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/about" element={<About />} />
            <Route path="/qna" element={<QnAPage />} />
          </Routes>
        </main>

        <footer className="bg-gray-900 text-gray-400 text-center py-3 text-sm border-t border-gray-800">
          © 2025 BharatLex AI Legal Assistant — Built for prototyping.
        </footer>
      </div>
    </BrowserRouter>
  );
}

export default AppRouter;
