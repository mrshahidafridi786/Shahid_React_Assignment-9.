import React from 'react';

const ProfileHeader = ({ name, username, bio, avatarUrl }) => {
  return (
    <div className="flex items-center gap-6 pb-6 border-b border-gray-700">
      <img 
        src={avatarUrl} 
        alt={`${name}'s avatar`} 
        className="w-24 h-24 rounded-full border border-gray-700 shadow-sm"
      />
      <div>
        <h1 className="text-3xl font-bold text-gray-100">{name}</h1>
        <p className="text-xl text-gray-400 pb-2">{username}</p>
        <p className="text-gray-300">{bio}</p>
      </div>
    </div>
  );
};

export default ProfileHeader;
