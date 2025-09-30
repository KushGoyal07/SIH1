import React, { useState, useEffect } from 'react'
import { Plus, Edit, Trash2, Power, PowerOff } from 'lucide-react'
import RuleEditor from '../components/RuleEditor'

const RuleManagement = () => {
  const [rules, setRules] = useState([])
  const [showEditor, setShowEditor] = useState(false)
  const [editingRule, setEditingRule] = useState(null)

  useEffect(() => {
    // Mock rules data
    const mockRules = [
      {
        id: 1,
        name: 'PowerShell Remote File Download',
        description: 'Detects PowerShell downloading files from remote locations',
        severity: 'High',
        aptStage: 'Execution',
        enabled: true,
        conditions: [
          { field: 'process.name', operator: 'equals', value: 'powershell.exe' },
          { field: 'process.command_line', operator: 'contains', value: 'DownloadString' }
        ],
        createdAt: '2024-01-15T10:30:00Z',
        lastTriggered: '2024-01-20T14:22:00Z'
      },
      {
        id: 2,
        name: 'Credential Dumping via Mimikatz',
        description: 'Detects potential credential dumping using Mimikatz',
        severity: 'Critical',
        aptStage: 'Credential Access',
        enabled: true,
        conditions: [
          { field: 'process.name', operator: 'equals', value: 'lsass.exe' },
          { field: 'process.parent.name', operator: 'contains', value: 'mimikatz' }
        ],
        createdAt: '2024-01-10T09:15:00Z',
        lastTriggered: '2024-01-19T16:45:00Z'
      },
      {
        id: 3,
        name: 'Suspicious Registry Persistence',
        description: 'Detects modifications to registry run keys for persistence',
        severity: 'Medium',
        aptStage: 'Persistence',
        enabled: false,
        conditions: [
          { field: 'registry.path', operator: 'contains', value: 'CurrentVersion\\Run' },
          { field: 'event.action', operator: 'equals', value: 'RegistryValueSet' }
        ],
        createdAt: '2024-01-12T11:20:00Z',
        lastTriggered: null
      }
    ]
    setRules(mockRules)
  }, [])

  const handleCreateRule = () => {
    setEditingRule(null)
    setShowEditor(true)
  }

  const handleEditRule = (rule) => {
    setEditingRule(rule)
    setShowEditor(true)
  }

  const handleDeleteRule = (ruleId) => {
    if (window.confirm('Are you sure you want to delete this rule?')) {
      setRules(rules.filter(rule => rule.id !== ruleId))
    }
  }

  const handleToggleRule = (ruleId) => {
    setRules(rules.map(rule => 
      rule.id === ruleId ? { ...rule, enabled: !rule.enabled } : rule
    ))
  }

  const handleSaveRule = (ruleData) => {
    if (editingRule) {
      // Update existing rule
      setRules(rules.map(rule => 
        rule.id === editingRule.id ? { ...rule, ...ruleData } : rule
      ))
    } else {
      // Create new rule
      const newRule = {
        ...ruleData,
        id: Math.max(...rules.map(r => r.id), 0) + 1,
        createdAt: new Date().toISOString(),
        lastTriggered: null
      }
      setRules([...rules, newRule])
    }
    setShowEditor(false)
    setEditingRule(null)
  }

  const getSeverityBadgeClass = (severity) => {
    switch (severity.toLowerCase()) {
      case 'critical': return 'badge-critical'
      case 'high': return 'badge-high'
      case 'medium': return 'badge-medium'
      case 'low': return 'badge-low'
      default: return 'badge-medium'
    }
  }

  return (
    <div>
      <div style={{ 
        display: 'flex', 
        justifyContent: 'space-between', 
        alignItems: 'center',
        marginBottom: '32px'
      }}>
        <div>
          <h1 style={{ fontSize: '32px', fontWeight: 'bold', marginBottom: '8px' }}>
            Rule Management
          </h1>
          <p style={{ color: '#64748b' }}>
            Create, edit, and manage threat detection rules
          </p>
        </div>
        <button 
          className="btn btn-primary"
          onClick={handleCreateRule}
        >
          <Plus size={18} />
          Create Rule
        </button>
      </div>

      <div className="card">
        <div style={{ marginBottom: '20px' }}>
          <h2 style={{ fontSize: '20px', fontWeight: '600' }}>Detection Rules</h2>
          <p style={{ color: '#64748b', fontSize: '14px' }}>
            {rules.length} rules configured ({rules.filter(r => r.enabled).length} active)
          </p>
        </div>

        <div style={{ overflowX: 'auto' }}>
          <table className="table">
            <thead>
              <tr>
                <th>Rule Name</th>
                <th>Severity</th>
                <th>APT Stage</th>
                <th>Status</th>
                <th>Last Triggered</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {rules.map((rule) => (
                <tr key={rule.id}>
                  <td>
                    <div>
                      <div style={{ fontWeight: '500' }}>{rule.name}</div>
                      <div style={{ fontSize: '12px', color: '#64748b' }}>
                        {rule.description}
                      </div>
                    </div>
                  </td>
                  <td>
                    <span className={`badge ${getSeverityBadgeClass(rule.severity)}`}>
                      {rule.severity}
                    </span>
                  </td>
                  <td>{rule.aptStage}</td>
                  <td>
                    <span className={`badge ${rule.enabled ? 'badge-enabled' : 'badge-disabled'}`}>
                      {rule.enabled ? 'Enabled' : 'Disabled'}
                    </span>
                  </td>
                  <td>
                    {rule.lastTriggered 
                      ? new Date(rule.lastTriggered).toLocaleString()
                      : 'Never'
                    }
                  </td>
                  <td>
                    <div style={{ display: 'flex', gap: '8px' }}>
                      <button
                        className={`btn ${rule.enabled ? 'btn-secondary' : 'btn-success'}`}
                        onClick={() => handleToggleRule(rule.id)}
                        style={{ padding: '4px 8px' }}
                      >
                        {rule.enabled ? <PowerOff size={14} /> : <Power size={14} />}
                      </button>
                      <button
                        className="btn btn-secondary"
                        onClick={() => handleEditRule(rule)}
                        style={{ padding: '4px 8px' }}
                      >
                        <Edit size={14} />
                      </button>
                      <button
                        className="btn btn-danger"
                        onClick={() => handleDeleteRule(rule.id)}
                        style={{ padding: '4px 8px' }}
                      >
                        <Trash2 size={14} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {showEditor && (
        <RuleEditor
          rule={editingRule}
          onSave={handleSaveRule}
          onCancel={() => {
            setShowEditor(false)
            setEditingRule(null)
          }}
        />
      )}
    </div>
  )
}

export default RuleManagement
