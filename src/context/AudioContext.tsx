import React, { createContext, useContext, useState, ReactNode } from 'react';

export interface AudioContextType {
  isMuted: boolean;
  isPlaying: boolean;
  toggleAudio: () => void;
}

const AudioContext = createContext<AudioContextType | undefined>(undefined);

export const AudioProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  // Atmospheric sound is muted by default per DEC-007
  const [isMuted, setIsMuted] = useState(true);

  const toggleAudio = () => {
    setIsMuted((prev) => !prev);
  };

  return (
    <AudioContext.Provider
      value={{
        isMuted,
        isPlaying: !isMuted,
        toggleAudio,
      }}
    >
      {children}
    </AudioContext.Provider>
  );
};

export const useAudio = (): AudioContextType => {
  const context = useContext(AudioContext);
  if (!context) {
    throw new Error('useAudio must be used within an AudioProvider');
  }
  return context;
};
