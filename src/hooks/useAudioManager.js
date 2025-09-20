import { useState, useCallback, useRef } from 'react'

export const useAudioManager = () => {
  const [isPlaying, setIsPlaying] = useState(false)
  const [currentSoundscape, setCurrentSoundscape] = useState('nature')
  const [volume, setVolume] = useState(50)
  const audioContextRef = useRef(null)
  const gainNodeRef = useRef(null)
  const oscillatorRef = useRef(null)

  // Initialize Web Audio API
  const initAudioContext = useCallback(() => {
    if (!audioContextRef.current) {
      audioContextRef.current = new (window.AudioContext || window.webkitAudioContext)()
      gainNodeRef.current = audioContextRef.current.createGain()
      gainNodeRef.current.connect(audioContextRef.current.destination)
    }
  }, [])

  const playSound = useCallback((soundType) => {
    initAudioContext()
    
    if (oscillatorRef.current) {
      oscillatorRef.current.stop()
    }

    // Create different sounds based on type
    const soundConfigs = {
      nature: { frequency: 220, type: 'sine' },
      ambient: { frequency: 110, type: 'triangle' },
      focus: { frequency: 440, type: 'square' },
      energy: { frequency: 330, type: 'sawtooth' }
    }

    const config = soundConfigs[soundType] || soundConfigs.nature
    
    oscillatorRef.current = audioContextRef.current.createOscillator()
    oscillatorRef.current.type = config.type
    oscillatorRef.current.frequency.setValueAtTime(config.frequency, audioContextRef.current.currentTime)
    
    // Set volume
    gainNodeRef.current.gain.setValueAtTime(volume / 200, audioContextRef.current.currentTime)
    
    oscillatorRef.current.connect(gainNodeRef.current)
    oscillatorRef.current.start()
    
    setIsPlaying(true)
    setCurrentSoundscape(soundType)
  }, [volume, initAudioContext])

  const pauseSound = useCallback(() => {
    if (oscillatorRef.current) {
      oscillatorRef.current.stop()
      oscillatorRef.current = null
    }
    setIsPlaying(false)
  }, [])

  const changeVolume = useCallback((newVolume) => {
    setVolume(newVolume)
    if (gainNodeRef.current && isPlaying) {
      gainNodeRef.current.gain.setValueAtTime(newVolume / 200, audioContextRef.current.currentTime)
    }
  }, [isPlaying])

  const changeSoundscape = useCallback((soundType) => {
    if (isPlaying) {
      pauseSound()
      setTimeout(() => playSound(soundType), 100)
    } else {
      setCurrentSoundscape(soundType)
    }
  }, [isPlaying, pauseSound, playSound])

  return {
    isPlaying,
    currentSoundscape,
    volume,
    playSound,
    pauseSound,
    changeVolume,
    changeSoundscape
  }
}