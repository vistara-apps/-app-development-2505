import React, { useState, useEffect } from 'react'
import AppShell from './components/AppShell'
import SoundscapePlayer from './components/SoundscapePlayer'
import PreferenceSelector from './components/PreferenceSelector'
import SessionTimer from './components/SessionTimer'
import AnalyticsChart from './components/AnalyticsChart'
import { useFocusSession } from './hooks/useFocusSession'
import { useAudioManager } from './hooks/useAudioManager'
import { useAnalytics } from './hooks/useAnalytics'

function App() {
  const [currentView, setCurrentView] = useState('focus')
  const [userPreferences, setUserPreferences] = useState({
    soundType: 'nature',
    intensity: 50,
    adaptiveMode: true
  })

  const {
    session,
    isActive,
    startSession,
    pauseSession,
    endSession
  } = useFocusSession()

  const {
    isPlaying,
    currentSoundscape,
    volume,
    playSound,
    pauseSound,
    changeVolume,
    changeSoundscape
  } = useAudioManager()

  const { analytics, addSessionData } = useAnalytics()

  // Auto-adapt soundscape based on session time
  useEffect(() => {
    if (isActive && userPreferences.adaptiveMode && session) {
      const sessionDuration = Date.now() - session.startTime
      const adaptationInterval = 5 * 60 * 1000 // 5 minutes

      if (sessionDuration > 0 && sessionDuration % adaptationInterval < 1000) {
        // Gradually increase intensity for longer sessions
        const newIntensity = Math.min(userPreferences.intensity + 10, 100)
        setUserPreferences(prev => ({ ...prev, intensity: newIntensity }))
      }
    }
  }, [isActive, session, userPreferences.adaptiveMode, userPreferences.intensity])

  const handleStartFocus = () => {
    startSession(userPreferences)
    playSound(userPreferences.soundType)
  }

  const handleEndFocus = () => {
    if (session) {
      const sessionData = {
        duration: Date.now() - session.startTime,
        soundscape: currentSoundscape,
        preferences: userPreferences,
        effectiveness: Math.floor(Math.random() * 5) + 6 // Simulated 6-10 rating
      }
      addSessionData(sessionData)
    }
    endSession()
    pauseSound()
  }

  return (
    <AppShell currentView={currentView} onViewChange={setCurrentView}>
      {currentView === 'focus' && (
        <div className="space-y-8">
          <div className="text-center mb-8">
            <h1 className="text-5xl font-bold mb-4 bg-gradient-to-r from-accent to-primary bg-clip-text text-transparent">
              FocusWave
            </h1>
            <p className="text-muted text-lg">AI-Powered Adaptive Soundscapes for Deep Focus</p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            <div className="space-y-6">
              <PreferenceSelector
                preferences={userPreferences}
                onChange={setUserPreferences}
              />
              
              <SessionTimer
                session={session}
                isActive={isActive}
                onStart={handleStartFocus}
                onPause={pauseSession}
                onEnd={handleEndFocus}
              />
            </div>

            <div>
              <SoundscapePlayer
                isPlaying={isPlaying}
                currentSoundscape={currentSoundscape}
                volume={volume}
                onPlay={playSound}
                onPause={pauseSound}
                onVolumeChange={changeVolume}
                onSoundscapeChange={changeSoundscape}
                preferences={userPreferences}
              />
            </div>
          </div>
        </div>
      )}

      {currentView === 'analytics' && (
        <div className="space-y-8">
          <h2 className="text-3xl font-bold mb-6">Focus Analytics</h2>
          <AnalyticsChart data={analytics} />
        </div>
      )}

      {currentView === 'integrations' && (
        <div className="space-y-8">
          <h2 className="text-3xl font-bold mb-6">Productivity Integrations</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {['Todoist', 'Trello', 'Google Calendar'].map((tool) => (
              <div key={tool} className="glass rounded-lg p-6">
                <h3 className="text-xl font-semibold mb-4">{tool}</h3>
                <p className="text-muted mb-4">Connect with {tool} to trigger focus sessions based on your tasks.</p>
                <button className="w-full bg-primary hover:bg-primary/80 transition-colors px-4 py-2 rounded-md">
                  Connect {tool}
                </button>
              </div>
            ))}
          </div>
        </div>
      )}
    </AppShell>
  )
}

export default App