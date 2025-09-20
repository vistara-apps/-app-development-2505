import React from 'react'
import { Sliders, ToggleLeft, ToggleRight } from 'lucide-react'

const PreferenceSelector = ({ preferences, onChange }) => {
  const soundTypes = [
    { id: 'nature', name: 'Nature', description: 'Rain, wind, ocean waves' },
    { id: 'ambient', name: 'Ambient', description: 'Atmospheric textures' },
    { id: 'focus', name: 'Focus', description: 'Binaural beats, white noise' },
    { id: 'energy', name: 'Energy', description: 'Upbeat ambient rhythms' },
  ]

  const handleSoundTypeChange = (soundType) => {
    onChange({ ...preferences, soundType })
  }

  const handleIntensityChange = (intensity) => {
    onChange({ ...preferences, intensity })
  }

  const handleAdaptiveModeToggle = () => {
    onChange({ ...preferences, adaptiveMode: !preferences.adaptiveMode })
  }

  return (
    <div className="glass rounded-lg p-6 space-y-6">
      <div className="flex items-center space-x-2 mb-4">
        <Sliders size={20} className="text-accent" />
        <h3 className="text-xl font-semibold">Focus Preferences</h3>
      </div>

      {/* Sound Type Selection */}
      <div>
        <label className="block text-sm font-medium mb-3">Sound Type</label>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          {soundTypes.map((type) => (
            <button
              key={type.id}
              onClick={() => handleSoundTypeChange(type.id)}
              className={`p-4 rounded-md text-left transition-all duration-200 ${
                preferences.soundType === type.id
                  ? 'bg-accent/20 border-2 border-accent'
                  : 'bg-surface/50 border-2 border-transparent hover:bg-surface'
              }`}
            >
              <div className="font-medium">{type.name}</div>
              <div className="text-sm text-muted mt-1">{type.description}</div>
            </button>
          ))}
        </div>
      </div>

      {/* Intensity Slider */}
      <div>
        <label className="block text-sm font-medium mb-3">
          Intensity: {preferences.intensity}%
        </label>
        <input
          type="range"
          min="0"
          max="100"
          value={preferences.intensity}
          onChange={(e) => handleIntensityChange(parseInt(e.target.value))}
          className="w-full h-2 bg-surface rounded-lg appearance-none cursor-pointer"
        />
        <div className="flex justify-between text-xs text-muted mt-1">
          <span>Calm</span>
          <span>Intense</span>
        </div>
      </div>

      {/* Adaptive Mode Toggle */}
      <div className="flex items-center justify-between">
        <div>
          <div className="font-medium">Adaptive Mode</div>
          <div className="text-sm text-muted">AI adjusts soundscape during your session</div>
        </div>
        <button
          onClick={handleAdaptiveModeToggle}
          className="text-accent hover:text-accent/80 transition-colors"
        >
          {preferences.adaptiveMode ? <ToggleRight size={24} /> : <ToggleLeft size={24} />}
        </button>
      </div>
    </div>
  )
}

export default PreferenceSelector