import React, { useState, useEffect } from 'react'
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts'
import { AlertTriangle, Shield, Activity, TrendingUp } from 'lucide-react'
import APTLifecycleTracker from '../components/APTLifecycleTracker'
import LatestAlerts from '../components/LatestAlerts'

const Dashboard = () => {
  const [stats, setStats] = useState({
    totalAlerts: 0,
    activeRules: 0,
    criticalAlerts: 0,
    detectionRate: 0
  })

  const [alertsData, setAlertsData] = useState([])

  useEffect(() => {
    // Simulate fetching dashboard data
    const fetchDashboardData = () => {
      // Mock stats
      setStats({
        totalAlerts: 1247,
        activeRules: 89,
        criticalAlerts: 23,
        detectionRate: 94.2
      })

      // Mock alerts timeline data
      const mockAlertsData = [
        { time: '00:00', alerts: 12 },
        { time: '04:00', alerts: 8 },
        { time: '08:00', alerts: 25 },
        { time: '12:00', alerts: 18 },
        { time: '16:00', alerts: 32 },
        { time: '20:00', alerts: 15 },
        { time: '24:00', alerts: 9 }
      ]
      setAlertsData(mockAlertsData)
    }

    fetchDashboardData()
  }, [])

  return (
    <div>
      <div style={{ marginBottom: '32px' }}>
        <h1 style={{ fontSize: '32px', fontWeight: 'bold', marginBottom: '8px' }}>
          Threat Detection Dashboard
        </h1>
        <p style={{ color: '#64748b' }}>
          Real-time monitoring of Advanced Persistent Threat detection rules and alerts
        </p>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-4" style={{ marginBottom: '32px' }}>
        <div className="stat-card">
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: '12px' }}>
            <AlertTriangle size={24} color="#ef4444" />
          </div>
          <div className="stat-number">{stats.totalAlerts.toLocaleString()}</div>
          <div className="stat-label">Total Alerts</div>
        </div>

        <div className="stat-card">
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: '12px' }}>
            <Shield size={24} color="#10b981" />
          </div>
          <div className="stat-number">{stats.activeRules}</div>
          <div className="stat-label">Active Rules</div>
        </div>

        <div className="stat-card">
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: '12px' }}>
            <Activity size={24} color="#f59e0b" />
          </div>
          <div className="stat-number">{stats.criticalAlerts}</div>
          <div className="stat-label">Critical Alerts</div>
        </div>

        <div className="stat-card">
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: '12px' }}>
            <TrendingUp size={24} color="#3b82f6" />
          </div>
          <div className="stat-number">{stats.detectionRate}%</div>
          <div className="stat-label">Detection Rate</div>
        </div>
      </div>

      {/* Alerts Timeline Chart */}
      <div className="card" style={{ marginBottom: '32px' }}>
        <h2 style={{ fontSize: '20px', fontWeight: '600', marginBottom: '20px' }}>
          Alerts Timeline (Last 24 Hours)
        </h2>
        <ResponsiveContainer width="100%" height={300}>
          <LineChart data={alertsData}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="time" />
            <YAxis />
            <Tooltip />
            <Line 
              type="monotone" 
              dataKey="alerts" 
              stroke="#3b82f6" 
              strokeWidth={2}
              dot={{ fill: '#3b82f6', strokeWidth: 2, r: 4 }}
            />
          </LineChart>
        </ResponsiveContainer>
      </div>

      {/* APT Lifecycle Tracker */}
      <div className="card" style={{ marginBottom: '32px' }}>
        <h2 style={{ fontSize: '20px', fontWeight: '600', marginBottom: '20px' }}>
          APT Attack Lifecycle Monitoring
        </h2>
        <APTLifecycleTracker />
      </div>

      {/* Latest Alerts */}
      <div className="card">
        <h2 style={{ fontSize: '20px', fontWeight: '600', marginBottom: '20px' }}>
          Latest High-Severity Alerts
        </h2>
        <LatestAlerts />
      </div>
    </div>
  )
}

export default Dashboard
