import React, { useState, useEffect } from 'react'
import { Plus, Minus, Save, X } from 'lucide-react'

const RuleEditor = ({ rule, onSave, onCancel }) => {
  const [formData, setFormData] = useState({
    name: '',
    description: '',
    severity: 'Medium',
    aptStage: 'Execution',
    enabled: true,
    conditions: [{ field: '', operator: 'equals', value: '' }]
  })

  const aptStages = [
    'Initial Access',
    'Execution',
    'Persistence',
    'Privilege Escalation',
    'Defense Evasion',
    'Credential Access',
    'Discovery',
    'Lateral Movement',
    'Collection',
    'Command & Control',
    'Exfiltration',
    'Impact'
  ]

  const operators = [
    { value: 'equals', label: 'Equals' },
    { value: 'contains', label: 'Contains' },
    { value: 'starts_with', label: 'Starts With' },
    { value: 'ends_with', label: 'Ends With' },
    { value: 'regex', label: 'Regex Match' },
    { value: 'not_equals', label: 'Not Equals' },
    { value: 'greater_than', label: 'Greater Than' },
    { value: 'less_than', label: 'Less Than' }
  ]

  const commonFields = [
    'process.name',
    'process.command_line',
    'process.parent.name',
    'file.path',
    'file.name',
    'registry.path',
    'registry.key',
    'network.destination.ip',
    'network.destination.port',
    'event.action',
    'event.code',
    'user.name',
    'host.name'
  ]

  useEffect(() => {
    if (rule) {
      setFormData({
        name: rule.name || '',
        description: rule.description || '',
        severity: rule.severity || 'Medium',
        aptStage: rule.aptStage || 'Execution',
        enabled: rule.enabled !== undefined ? rule.enabled : true,
        conditions: rule.conditions || [{ field: '', operator: 'equals', value: '' }]
      })
    }
  }, [rule])

  const handleInputChange = (field, value) => {
    setFormData(prev => ({
      ...prev,
      [field]: value
    }))
  }

  const handleConditionChange = (index, field, value) => {
    const newConditions = [...formData.conditions]
    newConditions[index] = {
      ...newConditions[index],
      [field]: value
    }
    setFormData(prev => ({
      ...prev,
      conditions: newConditions
    }))
  }

  const addCondition = () => {
    setFormData(prev => ({
      ...prev,
      conditions: [...prev.conditions, { field: '', operator: 'equals', value: '' }]
    }))
  }

  const removeCondition = (index) => {
    if (formData.conditions.length > 1) {
      const newConditions = formData.conditions.filter((_, i) => i !== index)
      setFormData(prev => ({
        ...prev,
        conditions: newConditions
      }))
    }
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    
    // Validate form
    if (!formData.name.trim()) {
      alert('Rule name is required')
      return
    }
    
    if (!formData.description.trim()) {
      alert('Rule description is required')
      return
    }
    
    // Validate conditions
    const validConditions = formData.conditions.filter(
      condition => condition.field && condition.value
    )
    
    if (validConditions.length === 0) {
      alert('At least one valid condition is required')
      return
    }
    
    onSave({
      ...formData,
      conditions: validConditions
    })
  }

  return (
    <div className="modal-overlay">
      <div className="modal" style={{ maxWidth: '800px' }}>
        <div className="modal-header">
          <h3 className="modal-title">
            {rule ? 'Edit Rule' : 'Create New Rule'}
          </h3>
          <button className="close-btn" onClick={onCancel}>
            ×
          </button>
        </div>

        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label className="form-label">Rule Name *</label>
            <input
              type="text"
              className="form-input"
              value={formData.name}
              onChange={(e) => handleInputChange('name', e.target.value)}
              placeholder="e.g., PowerShell Remote File Download"
              required
            />
          </div>

          <div className="form-group">
            <label className="form-label">Description *</label>
            <textarea
              className="form-textarea"
              value={formData.description}
              onChange={(e) => handleInputChange('description', e.target.value)}
              placeholder="Describe what this rule detects..."
              required
            />
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
            <div className="form-group">
              <label className="form-label">Severity</label>
              <select
                className="form-select"
                value={formData.severity}
                onChange={(e) => handleInputChange('severity', e.target.value)}
              >
                <option value="Low">Low</option>
                <option value="Medium">Medium</option>
                <option value="High">High</option>
                <option value="Critical">Critical</option>
              </select>
            </div>

            <div className="form-group">
              <label className="form-label">APT Lifecycle Stage</label>
              <select
                className="form-select"
                value={formData.aptStage}
                onChange={(e) => handleInputChange('aptStage', e.target.value)}
              >
                {aptStages.map(stage => (
                  <option key={stage} value={stage}>{stage}</option>
                ))}
              </select>
            </div>
          </div>

          <div className="form-group">
            <label style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
              <input
                type="checkbox"
                checked={formData.enabled}
                onChange={(e) => handleInputChange('enabled', e.target.checked)}
              />
              <span className="form-label" style={{ margin: 0 }}>Enable rule immediately</span>
            </label>
          </div>

          <div className="form-group">
            <label className="form-label">Detection Conditions *</label>
            <p style={{ fontSize: '12px', color: '#64748b', marginBottom: '12px' }}>
              Define the conditions that must be met to trigger this rule. All conditions are combined with AND logic.
            </p>
            
            {formData.conditions.map((condition, index) => (
              <div key={index} className="condition-group">
                <div className="condition-row">
                  <div className="form-group" style={{ margin: 0 }}>
                    <label className="form-label">Field</label>
                    <select
                      className="form-select"
                      value={condition.field}
                      onChange={(e) => handleConditionChange(index, 'field', e.target.value)}
                    >
                      <option value="">Select field...</option>
                      {commonFields.map(field => (
                        <option key={field} value={field}>{field}</option>
                      ))}
                    </select>
                  </div>
                  
                  <div className="form-group" style={{ margin: 0 }}>
                    <label className="form-label">Operator</label>
                    <select
                      className="form-select"
                      value={condition.operator}
                      onChange={(e) => handleConditionChange(index, 'operator', e.target.value)}
                    >
                      {operators.map(op => (
                        <option key={op.value} value={op.value}>{op.label}</option>
                      ))}
                    </select>
                  </div>
                  
                  <div className="form-group" style={{ margin: 0 }}>
                    <label className="form-label">Value</label>
                    <input
                      type="text"
                      className="form-input"
                      value={condition.value}
                      onChange={(e) => handleConditionChange(index, 'value', e.target.value)}
                      placeholder="Enter value..."
                    />
                  </div>
                  
                  {formData.conditions.length > 1 && (
                    <button
                      type="button"
                      className="remove-condition-btn"
                      onClick={() => removeCondition(index)}
                    >
                      <Minus size={16} />
                    </button>
                  )}
                </div>
              </div>
            ))}
            
            <button
              type="button"
              className="add-condition-btn"
              onClick={addCondition}
            >
              <Plus size={16} />
              Add Condition
            </button>
          </div>

          <div style={{ 
            display: 'flex', 
            gap: '12px', 
            justifyContent: 'flex-end',
            marginTop: '24px',
            paddingTop: '20px',
            borderTop: '1px solid #e5e7eb'
          }}>
            <button type="button" className="btn btn-secondary" onClick={onCancel}>
              <X size={16} />
              Cancel
            </button>
            <button type="submit" className="btn btn-primary">
              <Save size={16} />
              {rule ? 'Update Rule' : 'Create Rule'}
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}

export default RuleEditor
