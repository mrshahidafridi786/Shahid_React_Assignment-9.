import React from 'react';
import ProfileHeader from './components/ProfileHeader';
import ProfileSidebar from './components/ProfileSidebar';
import RepositoryList from './components/RepositoryList';

function App() {
  const userProfile = {
    name: "Linus Torvalds",
    username: "torvalds",
    bio: "Creator of Linux and Git",
    avatarUrl: "https://avatars.githubusercontent.com/u/1024025?v=4",
    followers: "200k",
    following: "0",
    location: "Finland",
    website: "https://linuxfoundation.org"
  };

  const repositories = [
    { 
      name: "linux", 
      description: "Linux kernel source tree", 
      language: "C", 
      stars: "164k", 
      color: "bg-gray-500",
      childrenContent: "Open Source Project"
    },
    { 
      name: "git", 
      description: "Git source code mirror - This is a publish-only repository.", 
      language: "C", 
      stars: "50k", 
      color: "bg-gray-500",
      childrenContent: "Version Control System"
    },
    { 
      name: "subsurface", 
      description: "Subsurface dive log program", 
      language: "C", 
      stars: "2.4k", 
      color: "bg-gray-500",
      childrenContent: "Personal Project"
    },
    { 
      name: "test-tlb", 
      description: "Linux kernel tlb test", 
      language: "C", 
      stars: "800", 
      color: "bg-gray-500"
    },
    { 
      name: "uemacs", 
      description: "MicroEMACS clone", 
      language: "C", 
      stars: "600", 
      color: "bg-gray-500"
    }
  ];

  return (
    <div className="min-h-screen bg-gray-900 text-gray-200 font-sans pb-10">
      <div className="max-w-6xl mx-auto px-4 pt-10">
        
        {/* Top Header Section */}
        <div className="mb-8">
          <ProfileHeader 
            name={userProfile.name}
            username={userProfile.username}
            bio={userProfile.bio}
            avatarUrl={userProfile.avatarUrl}
          />
        </div>

        {/* Main Content: Sidebar + Repo List Layout */}
        <div className="flex flex-col md:flex-row gap-8">
          
          {/* Sidebar */}
          <div className="w-full md:w-1/4">
            <ProfileSidebar 
              followers={userProfile.followers}
              following={userProfile.following}
              location={userProfile.location}
              website={userProfile.website}
            />
          </div>

          {/* Repositories */}
          <div className="w-full md:w-3/4">
            <RepositoryList repositories={repositories} />
          </div>

        </div>
      </div>
    </div>
  );
}

export default App;
