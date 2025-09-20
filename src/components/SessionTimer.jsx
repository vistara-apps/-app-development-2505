import React, { useState, useEffect } from 'react'
import { Play, Pause, Square, Timer, Target } from 'lucide-react'

const SessionTimer = ({ session, isActive, onStart, onPause, onEnd }) => {
  const [elapsedTime, setElapsedTime] = useState(0)
  const [targetDuration, setTargetDuration] = useState(25 * 60) // 25 minutes default

  useEffect(() => {
    let interval = null
    if (isActive && session) {
      interval = setInterval(() => {
        setElapsedTime(Date.now() - session.startTime)
      }, 1000)
    } else {
      setElapsedTime(0)
    }
    return () => {
      if (interval) clearInterval(interval)
    }
  }, [isActive, session])

  const formatTime = (ms) => {
    const totalSeconds = Math.floor(ms / 1000)
    const minutes = Math.floor(totalSeconds / 60)
    const seconds = totalSeconds % 60
    return `${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')}`
  }

  const progress = Math.min((elapsedTime / (targetDuration * 1000)) * 100, 100)

  const presetDurations = [
    { label: '15 min', value: 15 * 60 },
    { label: '25 min', value: 25 * 60 },
    { label: '45 min', value: 45 * 60 },
    { label: '60 min', value: 60 * 60 },
  ]

  return (
    <div className="glass rounded-lg p-6 space-y-6">
      <div className="flex items-center space-x-2 mb-4">
        <Timer size={20} className="text-accent" />
        <h3 className="text-xl font-semibold">Focus Session</h3>
      </div>

      {/* Target Duration Selection */}
      {!isActive && (
        <div>
          <label className="block text-sm font-medium mb-3">Target Duration</label>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
            {presetDurations.map((preset) => (
              <button
                key={preset.value}
                onClick={() => setTargetDuration(preset.value)}
                className={`px-3 py-2 rounded-md text-sm transition-colors ${
                  targetDuration === preset.value
                    ? 'bg-accent text-bg'
                    : 'bg-surface/50 hover:bg-surface'
                }`}
              >
                {preset.label}
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Timer Display */}
      <div className="text-center">
        <div className="relative w-32 h-32 mx-auto mb-4">
          <svg className="w-32 h-32 transform -rotate-90" viewBox="0 0 120 120">
            <circle
              cx="60"
              cy="60"
              r="54"
              stroke="hsl(210 20% 20%)"
              strokeWidth="8"
              fill="none"
            />
            <circle
              cx="60"
              cy="60"
              r="54"
              stroke="hsl(170 70% 50%)"
              strokeWidth="8"
              fill="none"
              strokeDasharray={`${2 * Math.PI * 54}`}
              strokeDashoffset={`${2 * Math.PI * 54 * (1 - progress / 100)}`}
              strokeLinecap="round"
              className="transition-all duration-1000 ease-out"
            />
          </svg>
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="text-center">
              <div className="text-2xl font-bold">{formatTime(elapsedTime)}</div>
              <div className="text-xs text-muted">
                / {formatTime(targetDuration * 1000)}
              </div>
            </div>
          </div>
        </div>

        {/* Session Status */}
        <div className="text-sm text-muted mb-4">
          {isActive ? (
            <div className="flex items-center justify-center space-x-2">
              <div className="w-2 h-2 bg-accent rounded-full animate-pulse"></div>
              <span>Focus session active</span>
            </div>
          ) : (
            <span>Ready to focus</span>
          )}
        </div>
      </div>

      {/* Controls */}
      <div className="flex items-center justify-center space-x-4">
        {!isActive ? (
          <button
            onClick={onStart}
            className="flex items-center space-x-2 bg-accent hover:bg-accent/80 transition-colors px-6 py-3 rounded-md font-medium"
          >
            <Play size={16} />
            <span>Start Focus</span>
          </button>
        ) : (
          <>
            <button
              onClick={onPause}
              className="flex items-center space-x-2 bg-surface hover:bg-surface/80 transition-colors px-4 py-2 rounded-md"
            >
              <Pause size={16} />
              <span>Pause</span>
            </button>
            <button
              onClick={onEnd}
              className="flex items-center space-x-2 bg-red-600 hover:bg-red-700 transition-colors px-4 py-2 rounded-md"
            >
              <Square size={16} />
              <span>End Session</span>
            </button>
          </>
        )}
      </div>

      {/* Progress Indicator */}
      {isActive && (
        <div className="space-y-2">
          <div className="flex justify-between text-sm">
            <span>Progress</span>
            <span>{Math.round(progress)}%</span>
          </div>
          <div className="w-full bg-surface rounded-full h-2">
            <div
              className="bg-accent h-2 rounded-full transition-all duration-1000 ease-out"
              style={{ width: `${progress}%` }}
            ></div>
          </div>
        </div>
      )}
    </div>
  )
}

export default SessionTimer