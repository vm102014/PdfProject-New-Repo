import React from 'react';
import { Routes, Route } from 'react-router-dom';
import Header from './components/Header';
import ToolSelector from './components/ToolSelector';
import ToolPage from './components/ToolPage';
import About from './components/About';

const App: React.FC = () => {
  return (
    <div className="min-h-screen bg-gray-100 text-slate-800 dark:bg-slate-900 dark:text-slate-100 flex flex-col items-center p-4 sm:p-6 lg:p-8">
      <div className="w-full max-w-6xl mx-auto">
        <Header />
        <main className="mt-8">
          <Routes>
            <Route path="/" element={<ToolSelector />} />
            <Route path="/about" element={<About />} />
            <Route path="/tool/:toolId" element={<ToolPage />} />
          </Routes>
        </main>
      </div>
    </div>
  );
};

export default App;