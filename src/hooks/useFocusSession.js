import { useState, useCallback } from 'react'

export const useFocusSession = () => {
  const [session, setSession] = useState(null)
  const [isActive, setIsActive] = useState(false)

  const startSession = useCallback((preferences) => {
    const newSession = {
      id: Date.now(),
      startTime: Date.now(),
      preferences,
      isActive: true
    }
    setSession(newSession)
    setIsActive(true)
  }, [])

  const pauseSession = useCallback(() => {
    setIsActive(false)
  }, [])

  const resumeSession = useCallback(() => {
    setIsActive(true)
  }, [])

  const endSession = useCallback(() => {
    setSession(null)
    setIsActive(false)
  }, [])

  return {
    session,
    isActive,
    startSession,
    pauseSession,
    resumeSession,
    endSession
  }
}