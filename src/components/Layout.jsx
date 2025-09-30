import React from 'react'
import { Link, useLocation } from 'react-router-dom'
import { Shield, Home, Settings, AlertTriangle } from 'lucide-react'

const Layout = ({ children }) => {
  const location = useLocation()

  const navigation = [
    { name: 'Dashboard', href: '/', icon: Home },
    { name: 'Rules', href: '/rules', icon: Settings },
    { name: 'Alerts', href: '/alerts', icon: AlertTriangle },
  ]

  return (
    <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
      <header style={{ 
        backgroundColor: '#1e293b', 
        color: 'white', 
        padding: '16px 0',
        boxShadow: '0 1px 3px 0 rgba(0, 0, 0, 0.1)'
      }}>
        <div className="container">
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
              <Shield size={32} />
              <h1 style={{ fontSize: '24px', fontWeight: 'bold' }}>APT-Hunter UI</h1>
            </div>
            <nav>
              <ul style={{ display: 'flex', gap: '24px', listStyle: 'none' }}>
                {navigation.map((item) => {
                  const Icon = item.icon
                  const isActive = location.pathname === item.href
                  return (
                    <li key={item.name}>
                      <Link
                        to={item.href}
                        style={{
                          display: 'flex',
                          alignItems: 'center',
                          gap: '8px',
                          color: isActive ? '#3b82f6' : 'white',
                          textDecoration: 'none',
                          padding: '8px 16px',
                          borderRadius: '6px',
                          backgroundColor: isActive ? 'rgba(59, 130, 246, 0.1)' : 'transparent',
                          transition: 'all 0.2s'
                        }}
                      >
                        <Icon size={18} />
                        {item.name}
                      </Link>
                    </li>
                  )
                })}
              </ul>
            </nav>
          </div>
        </div>
      </header>

      <main style={{ flex: 1, padding: '24px 0' }}>
        <div className="container">
          {children}
        </div>
      </main>

      <footer style={{ 
        backgroundColor: '#f8fafc', 
        borderTop: '1px solid #e2e8f0',
        padding: '16px 0',
        textAlign: 'center',
        color: '#64748b'
      }}>
        <div className="container">
          <p>&copy; 2024 APT-Hunter UI. Advanced Persistent Threat Detection System.</p>
        </div>
      </footer>
    </div>
  )
}

export default Layout
