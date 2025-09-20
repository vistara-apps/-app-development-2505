import React, { useState } from 'react'
import { Play, Pause, Volume2, VolumeX, Waves, Wind, Zap, Brain } from 'lucide-react'

const SoundscapePlayer = ({
  isPlaying,
  currentSoundscape,
  volume,
  onPlay,
  onPause,
  onVolumeChange,
  onSoundscapeChange,
  preferences
}) => {
  const [isMuted, setIsMuted] = useState(false)

  const soundscapes = [
    { id: 'nature', name: 'Forest Rain', icon: Waves, color: 'from-green-500 to-blue-500' },
    { id: 'ambient', name: 'Deep Space', icon: Wind, color: 'from-purple-500 to-pink-500' },
    { id: 'focus', name: 'Neural Flow', icon: Brain, color: 'from-accent to-primary' },
    { id: 'energy', name: 'Electric Storm', icon: Zap, color: 'from-yellow-500 to-red-500' },
  ]

  const handleTogglePlay = () => {
    if (isPlaying) {
      onPause()
    } else {
      onPlay(preferences.soundType)
    }
  }

  const handleVolumeToggle = () => {
    setIsMuted(!isMuted)
    onVolumeChange(isMuted ? volume : 0)
  }

  return (
    <div className="glass rounded-lg p-6 space-y-6">
      <h3 className="text-xl font-semibold mb-4">Soundscape Player</h3>
      
      {/* Visualizer */}
      <div className="relative h-32 bg-surface/50 rounded-md overflow-hidden">
        <div className="absolute inset-0 flex items-center justify-center">
          {isPlaying ? (
            <div className="flex space-x-1">
              {[...Array(20)].map((_, i) => (
                <div
                  key={i}
                  className="w-1 bg-accent animate-pulse"
                  style={{
                    height: `${Math.random() * 60 + 20}px`,
                    animationDelay: `${i * 0.1}s`,
                    animationDuration: `${Math.random() * 0.5 + 0.5}s`
                  }}
                />
              ))}
            </div>
          ) : (
            <div className="text-muted">Select a soundscape to begin</div>
          )}
        </div>
      </div>

      {/* Soundscape Selection */}
      <div className="grid grid-cols-2 gap-3">
        {soundscapes.map((soundscape) => {
          const Icon = soundscape.icon
          return (
            <button
              key={soundscape.id}
              onClick={() => onSoundscapeChange(soundscape.id)}
              className={`p-4 rounded-md transition-all duration-200 ${
                currentSoundscape === soundscape.id
                  ? 'bg-gradient-to-r ' + soundscape.color + ' text-white scale-105'
                  : 'bg-surface/50 hover:bg-surface'
              }`}
            >
              <div className="flex flex-col items-center space-y-2">
                <Icon size={24} />
                <span className="text-sm font-medium">{soundscape.name}</span>
              </div>
            </button>
          )
        })}
      </div>

      {/* Controls */}
      <div className="flex items-center justify-between">
        <button
          onClick={handleTogglePlay}
          className="w-12 h-12 rounded-full bg-accent hover:bg-accent/80 transition-colors flex items-center justify-center"
        >
          {isPlaying ? <Pause size={20} /> : <Play size={20} />}
        </button>

        <div className="flex items-center space-x-3 flex-1 mx-4">
          <button onClick={handleVolumeToggle} className="text-muted hover:text-text">
            {isMuted || volume === 0 ? <VolumeX size={20} /> : <Volume2 size={20} />}
          </button>
          <input
            type="range"
            min="0"
            max="100"
            value={isMuted ? 0 : volume}
            onChange={(e) => onVolumeChange(parseInt(e.target.value))}
            className="flex-1 h-2 bg-surface rounded-lg appearance-none cursor-pointer slider"
          />
          <span className="text-sm text-muted w-8">{isMuted ? 0 : volume}</span>
        </div>
      </div>

      {/* Adaptive Indicator */}
      {preferences.adaptiveMode && (
        <div className="flex items-center space-x-2 text-sm text-accent">
          <div className="w-2 h-2 bg-accent rounded-full animate-pulse"></div>
          <span>Adaptive mode active - soundscape will evolve with your session</span>
        </div>
      )}
    </div>
  )
}

export default SoundscapePlayer