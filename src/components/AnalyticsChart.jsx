import React from 'react'
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, BarChart, Bar } from 'recharts'
import { TrendingUp, Clock, Target, Zap } from 'lucide-react'

const AnalyticsChart = ({ data }) => {
  // Calculate summary stats
  const totalSessions = data.length
  const totalFocusTime = data.reduce((sum, session) => sum + session.duration, 0)
  const averageSession = totalSessions > 0 ? totalFocusTime / totalSessions : 0
  const averageEffectiveness = totalSessions > 0 
    ? data.reduce((sum, session) => sum + session.effectiveness, 0) / totalSessions 
    : 0

  const formatDuration = (ms) => {
    const minutes = Math.floor(ms / (1000 * 60))
    return `${minutes}m`
  }

  const formatTime = (ms) => {
    const hours = Math.floor(ms / (1000 * 60 * 60))
    const minutes = Math.floor((ms % (1000 * 60 * 60)) / (1000 * 60))
    return hours > 0 ? `${hours}h ${minutes}m` : `${minutes}m`
  }

  // Prepare chart data
  const chartData = data.map((session, index) => ({
    session: index + 1,
    duration: Math.floor(session.duration / (1000 * 60)), // Convert to minutes
    effectiveness: session.effectiveness,
    date: new Date(Date.now() - (data.length - index) * 24 * 60 * 60 * 1000).toLocaleDateString()
  }))

  const stats = [
    {
      label: 'Total Sessions',
      value: totalSessions,
      icon: Target,
      color: 'text-accent'
    },
    {
      label: 'Total Focus Time',
      value: formatTime(totalFocusTime),
      icon: Clock,
      color: 'text-blue-400'
    },
    {
      label: 'Average Session',
      value: formatTime(averageSession),
      icon: TrendingUp,
      color: 'text-green-400'
    },
    {
      label: 'Effectiveness',
      value: `${Math.round(averageEffectiveness)}/10`,
      icon: Zap,
      color: 'text-yellow-400'
    }
  ]

  return (
    <div className="space-y-8">
      {/* Stats Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat, index) => {
          const Icon = stat.icon
          return (
            <div key={index} className="glass rounded-lg p-6">
              <div className="flex items-center justify-between mb-2">
                <Icon size={24} className={stat.color} />
                <div className="text-2xl font-bold">{stat.value}</div>
              </div>
              <div className="text-sm text-muted">{stat.label}</div>
            </div>
          )
        })}
      </div>

      {data.length > 0 ? (
        <>
          {/* Session Duration Chart */}
          <div className="glass rounded-lg p-6">
            <h3 className="text-xl font-semibold mb-4">Session Duration Trend</h3>
            <div className="h-64">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={chartData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="hsl(210 20% 25%)" />
                  <XAxis 
                    dataKey="session" 
                    stroke="hsl(210 10% 60%)"
                    fontSize={12}
                  />
                  <YAxis 
                    stroke="hsl(210 10% 60%)"
                    fontSize={12}
                    label={{ value: 'Minutes', angle: -90, position: 'insideLeft' }}
                  />
                  <Tooltip 
                    contentStyle={{
                      backgroundColor: 'hsl(210 20% 20%)',
                      border: '1px solid hsl(210 20% 30%)',
                      borderRadius: '8px',
                      color: 'hsl(210 10% 95%)'
                    }}
                    formatter={(value) => [`${value} minutes`, 'Duration']}
                  />
                  <Line 
                    type="monotone" 
                    dataKey="duration" 
                    stroke="hsl(170 70% 50%)" 
                    strokeWidth={2}
                    dot={{ fill: 'hsl(170 70% 50%)', strokeWidth: 2, r: 4 }}
                  />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* Effectiveness Chart */}
          <div className="glass rounded-lg p-6">
            <h3 className="text-xl font-semibold mb-4">Focus Effectiveness</h3>
            <div className="h-64">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={chartData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="hsl(210 20% 25%)" />
                  <XAxis 
                    dataKey="session" 
                    stroke="hsl(210 10% 60%)"
                    fontSize={12}
                  />
                  <YAxis 
                    stroke="hsl(210 10% 60%)"
                    fontSize={12}
                    domain={[0, 10]}
                    label={{ value: 'Rating', angle: -90, position: 'insideLeft' }}
                  />
                  <Tooltip 
                    contentStyle={{
                      backgroundColor: 'hsl(210 20% 20%)',
                      border: '1px solid hsl(210 20% 30%)',
                      borderRadius: '8px',
                      color: 'hsl(210 10% 95%)'
                    }}
                    formatter={(value) => [`${value}/10`, 'Effectiveness']}
                  />
                  <Bar 
                    dataKey="effectiveness" 
                    fill="hsl(210 40% 45%)"
                    radius={[4, 4, 0, 0]}
                  />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>
        </>
      ) : (
        <div className="glass rounded-lg p-12 text-center">
          <div className="text-muted mb-4">
            <BarChart3 size={48} className="mx-auto mb-4 opacity-50" />
            <p>No focus sessions yet</p>
            <p className="text-sm">Start your first session to see analytics</p>
          </div>
        </div>
      )}
    </div>
  )
}

export default AnalyticsChart