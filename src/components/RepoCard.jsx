import React, { useState } from 'react';

const RepoCard = ({ repoName, description, language, stars, languageColor = "bg-yellow-400", children }) => {
  const [isStarred, setIsStarred] = useState(false);

  const toggleStar = () => setIsStarred(!isStarred);

  return (
    <div className="flex flex-col p-5 border border-gray-700 bg-gray-800 rounded-lg hover:border-gray-500 transition-colors shadow-sm w-full">
      <div className="flex justify-between items-start mb-2">
        <h3 className="text-xl font-semibold text-blue-400 hover:underline cursor-pointer">
          {repoName}
        </h3>
        <button 
          onClick={toggleStar}
          className={`px-3 py-1 text-sm rounded-md border flex items-center gap-1 transition-colors ${
            isStarred 
              ? 'bg-gray-700 border-gray-600 text-yellow-400' 
              : 'bg-gray-800 border-gray-700 text-gray-300 hover:bg-gray-700'
          }`}
        >
          <svg className="w-4 h-4" fill={isStarred ? "currentColor" : "none"} stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M11.049 2.927c.3-.921 1.603-.921 1.902 0l1.519 4.674a1 1 0 00.95.69h4.915c.969 0 1.371 1.24.588 1.81l-3.976 2.888a1 1 0 00-.363 1.118l1.518 4.674c.3.922-.755 1.688-1.538 1.118l-3.976-2.888a1 1 0 00-1.176 0l-3.976 2.888c-.783.57-1.838-.197-1.538-1.118l1.518-4.674a1 1 0 00-.363-1.118l-3.976-2.888c-.784-.57-.38-1.81.588-1.81h4.914a1 1 0 00.951-.69l1.519-4.674z"></path>
          </svg>
          {isStarred ? 'Starred' : 'Star'}
        </button>
      </div>
      
      <p className="text-gray-400 mb-6 flex-grow">{description}</p>
      
      <div className="flex items-center gap-4 text-xs font-medium text-gray-400 mt-auto">
        <div className="flex items-center gap-1.5">
          <span className={`w-3 h-3 rounded-full ${languageColor}`}></span>
          {language}
        </div>
        <div className="flex items-center gap-1 hover:text-blue-400 cursor-pointer">
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M11.049 2.927c.3-.921 1.603-.921 1.902 0l1.519 4.674a1 1 0 00.95.69h4.915c.969 0 1.371 1.24.588 1.81l-3.976 2.888a1 1 0 00-.363 1.118l1.518 4.674c.3.922-.755 1.688-1.538 1.118l-3.976-2.888a1 1 0 00-1.176 0l-3.976 2.888c-.783.57-1.838-.197-1.538-1.118l1.518-4.674a1 1 0 00-.363-1.118l-3.976-2.888c-.784-.57-.38-1.81.588-1.81h4.914a1 1 0 00.951-.69l1.519-4.674z"></path>
          </svg>
          {stars}
        </div>
      </div>
      
      {/* Children prop rendering section */}
      {children && (
        <div className="mt-4 pt-3 border-t border-gray-700 text-sm text-gray-500">
          {children}
        </div>
      )}
    </div>
  );
};

export default RepoCard;
