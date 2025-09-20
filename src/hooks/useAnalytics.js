import { useState, useCallback } from 'react'

export const useAnalytics = () => {
  // Initialize with some sample data for demonstration
  const [analytics, setAnalytics] = useState([
    {
      duration: 25 * 60 * 1000, // 25 minutes
      soundscape: 'nature',
      preferences: { soundType: 'nature', intensity: 60 },
      effectiveness: 8,
      date: Date.now() - 3 * 24 * 60 * 60 * 1000
    },
    {
      duration: 45 * 60 * 1000, // 45 minutes
      soundscape: 'focus',
      preferences: { soundType: 'focus', intensity: 70 },
      effectiveness: 9,
      date: Date.now() - 2 * 24 * 60 * 60 * 1000
    },
    {
      duration: 30 * 60 * 1000, // 30 minutes
      soundscape: 'ambient',
      preferences: { soundType: 'ambient', intensity: 50 },
      effectiveness: 7,
      date: Date.now() - 1 * 24 * 60 * 60 * 1000
    }
  ])

  const addSessionData = useCallback((sessionData) => {
    setAnalytics(prev => [...prev, {
      ...sessionData,
      date: Date.now()
    }])
  }, [])

  const getWeeklyStats = useCallback(() => {
    const weekAgo = Date.now() - 7 * 24 * 60 * 60 * 1000
    const weeklyData = analytics.filter(session => session.date > weekAgo)
    
    return {
      totalSessions: weeklyData.length,
      totalTime: weeklyData.reduce((sum, session) => sum + session.duration, 0),
      averageEffectiveness: weeklyData.length > 0 
        ? weeklyData.reduce((sum, session) => sum + session.effectiveness, 0) / weeklyData.length 
        : 0
    }
  }, [analytics])

  return {
    analytics,
    addSessionData,
    getWeeklyStats
  }
}