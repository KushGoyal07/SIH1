import React, { useState, useEffect } from 'react'

const APTLifecycleTracker = () => {
  const [stageData, setStageData] = useState([])

  useEffect(() => {
    // Mock APT lifecycle stage data
    const mockStageData = [
      { name: 'Initial Access', count: 5, active: true },
      { name: 'Execution', count: 12, active: true },
      { name: 'Persistence', count: 3, active: false },
      { name: 'Privilege Escalation', count: 7, active: true },
      { name: 'Defense Evasion', count: 9, active: true },
      { name: 'Credential Access', count: 4, active: true },
      { name: 'Discovery', count: 6, active: false },
      { name: 'Lateral Movement', count: 2, active: false },
      { name: 'Collection', count: 1, active: false },
      { name: 'Command & Control', count: 8, active: true },
      { name: 'Exfiltration', count: 0, active: false },
      { name: 'Impact', count: 1, active: false }
    ]
    setStageData(mockStageData)
  }, [])

  return (
    <div>
      <p style={{ 
        textAlign: 'center', 
        marginBottom: '20px', 
        color: '#64748b',
        fontSize: '14px'
      }}>
        Real-time monitoring of APT attack stages based on triggered detection rules
      </p>
      
      <div className="apt-lifecycle">
        {stageData.map((stage, index) => (
          <div 
            key={index}
            className={`apt-stage ${stage.active ? 'active' : ''}`}
          >
            <div className="apt-stage-name">{stage.name}</div>
            <div className="apt-stage-count">{stage.count}</div>
          </div>
        ))}
      </div>

      <div style={{ 
        marginTop: '20px', 
        textAlign: 'center',
        fontSize: '12px',
        color: '#64748b'
      }}>
        <div style={{ display: 'flex', justifyContent: 'center', gap: '20px' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            <div style={{ 
              width: '12px', 
              height: '12px', 
              backgroundColor: '#fef2f2', 
              border: '2px solid #ef4444',
              borderRadius: '4px'
            }}></div>
            <span>Active Threats</span>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            <div style={{ 
              width: '12px', 
              height: '12px', 
              backgroundColor: '#f1f5f9', 
              border: '2px solid #e2e8f0',
              borderRadius: '4px'
            }}></div>
            <span>No Activity</span>
          </div>
        </div>
      </div>
    </div>
  )
}

export default APTLifecycleTracker
