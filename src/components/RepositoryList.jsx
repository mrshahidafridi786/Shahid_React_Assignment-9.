import React from 'react';
import RepoCard from './RepoCard';

const RepositoryList = ({ repositories }) => {
  return (
    <div className="flex-1">
      <div className="flex justify-between items-center mb-4 pb-2 border-b border-gray-700">
        <h2 className="text-xl font-semibold text-gray-100">Popular repositories</h2>
        <a href="#" className="text-sm text-blue-400 hover:underline">Customize your pins</a>
      </div>
      
      {/* Grid Layout for repos */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {repositories.map((repo, index) => (
          <RepoCard 
            key={index}
            repoName={repo.name}
            description={repo.description}
            language={repo.language}
            stars={repo.stars}
            languageColor={repo.color}
          >
            {repo.childrenContent}
          </RepoCard>
        ))}
      </div>
    </div>
  );
};

export default RepositoryList;
