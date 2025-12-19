import React from 'react';

interface LayoutProps {
  children: React.ReactNode;
}

export const Layout: React.FC<LayoutProps> = ({ children }) => {
  return (
    <div className="min-h-screen bg-gray-50 flex flex-col font-sans text-gray-900">
      <header className="bg-blue-900 text-white p-4 shadow-md sticky top-0 z-10">
        <div className="max-w-4xl mx-auto flex justify-between items-center">
          <h1 className="text-xl font-bold tracking-tight">IS324 AI Exam Prep</h1>
          <div className="text-xs opacity-80">Final Exam Edition</div>
        </div>
      </header>
      <main className="flex-grow max-w-4xl w-full mx-auto p-4 sm:p-6">
        {children}
      </main>
      <footer className="text-center p-4 text-gray-400 text-sm">
        Powered by Gemini • <a className="underline" href="https://naserowaimer.com"> Naser Alowaimer</a>
      </footer>
    </div>
  );
};