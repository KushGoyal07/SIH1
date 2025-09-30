import React, { useState, useEffect } from 'react'
import { Clock, Server, AlertTriangle } from 'lucide-react'

const LatestAlerts = () => {
  const [alerts, setAlerts] = useState([])

  useEffect(() => {
    // Mock latest alerts data
    const mockAlerts = [
      {
        id: 1,
        timestamp: '2024-01-20T14:22:00Z',
        ruleName: 'PowerShell Remote File Download',
        severity: 'high',
        sourceHost: 'WORKSTATION-01',
        processName: 'powershell.exe',
        aptStage: 'Execution'
      },
      {
        id: 2,
        timestamp: '2024-01-20T13:45:00Z',
        ruleName: 'Credential Dumping via Mimikatz',
        severity: 'critical',
        sourceHost: 'DC-01',
        processName: 'lsass.exe',
        aptStage: 'Credential Access'
      },
      {
        id: 3,
        timestamp: '2024-01-20T12:30:00Z',
        ruleName: 'Suspicious Network Connection',
        severity: 'medium',
        sourceHost: 'WORKSTATION-02',
        processName: 'svchost.exe',
        aptStage: 'Command & Control'
      },
      {
        id: 4,
        timestamp: '2024-01-20T11:15:00Z',
        ruleName: 'Registry Persistence Mechanism',
        severity: 'high',
        sourceHost: 'WORKSTATION-03',
        processName: 'reg.exe',
        aptStage: 'Persistence'
      }
    ]
    setAlerts(mockAlerts)
  }, [])

  const getTimeAgo = (timestamp) => {
    const now = new Date()
    const alertTime = new Date(timestamp)
    const diffInMinutes = Math.floor((now - alertTime) / (1000 * 60))
    
    if (diffInMinutes < 60) {
      return `${diffInMinutes}m ago`
    } else if (diffInMinutes < 1440) {
      return `${Math.floor(diffInMinutes / 60)}h ago`
    } else {
      return `${Math.floor(diffInMinutes / 1440)}d ago`
    }
  }

  return (
    <div>
      {alerts.length === 0 ? (
        <div style={{ 
          textAlign: 'center', 
          padding: '40px',
          color: '#64748b'
        }}>
          <AlertTriangle size={48} style={{ marginBottom: '16px', opacity: 0.5 }} />
          <p>No recent high-severity alerts</p>
        </div>
      ) : (
        <div>
          {alerts.map((alert) => (
            <div key={alert.id} className={`alert-item ${alert.severity}`}>
              <div style={{ 
                display: 'flex', 
                justifyContent: 'space-between', 
                alignItems: 'flex-start',
                marginBottom: '8px'
              }}>
                <h4 style={{ 
                  fontWeight: '600', 
                  fontSize: '16px',
                  margin: 0
                }}>
                  {alert.ruleName}
                </h4>
                <div style={{ 
                  display: 'flex', 
                  alignItems: 'center', 
                  gap: '4px',
                  fontSize: '12px',
                  color: '#64748b'
                }}>
                  <Clock size={12} />
                  {getTimeAgo(alert.timestamp)}
                </div>
              </div>
              
              <div style={{ 
                display: 'grid', 
                gridTemplateColumns: 'repeat(auto-fit, minmax(150px, 1fr))',
                gap: '12px',
                fontSize: '14px'
              }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                  <Server size={14} color="#64748b" />
                  <span><strong>Host:</strong> {alert.sourceHost}</span>
                </div>
                <div>
                  <strong>Process:</strong> {alert.processName}
                </div>
                <div>
                  <strong>Stage:</strong> {alert.aptStage}
                </div>
                <div>
                  <span className={`badge badge-${alert.severity}`}>
                    {alert.severity.charAt(0).toUpperCase() + alert.severity.slice(1)}
                  </span>
                </div>
              </div>
            </div>
          ))}
          
          <div style={{ 
            textAlign: 'center', 
            marginTop: '16px'
          }}>
            <button className="btn btn-secondary">
              View All Alerts
            </button>
          </div>
        </div>
      )}
    </div>
  )
}

export default LatestAlerts
