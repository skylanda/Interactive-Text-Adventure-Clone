import React from "react";

interface ChangeVolumeSliderProps {
  volume: number;
  setVolume: React.Dispatch<React.SetStateAction<number>>;
}

export const ChangeVolumeSlider: React.FC<ChangeVolumeSliderProps> = ({
  volume,
  setVolume,
}) => {
  return (
    <div className="volume-slider-container">
      <input
        type="range"
        min="0"
        max="1"
        step="0.01"
        value={volume}
        onChange={(e) => setVolume(parseFloat(e.target.value))}
        className="slider"
        role="slider"
        aria-label="volume"
      />
    </div>
  );
};
