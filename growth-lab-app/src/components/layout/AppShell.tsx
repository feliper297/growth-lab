import { useState } from 'react'
import { Outlet } from 'react-router-dom'
import { Sidebar } from './Sidebar'
import { Topbar } from './Topbar'
import { useApp } from '../../context/AppContext'
import { Toast } from '../ui/Card'

export function AppShell() {
  const { toast, clearToast, storageError } = useApp()
  const [sidebarOpen, setSidebarOpen] = useState(false)

  return (
    <div className="gl-app">
      <Sidebar open={sidebarOpen} onClose={() => setSidebarOpen(false)} />
      <main className="gl-main">
        <Topbar onMenuToggle={() => setSidebarOpen((v) => !v)} />
        <div className="gl-content">
          {storageError && (
            <div className="gl-banner warn" role="alert">
              {storageError}
            </div>
          )}
          <Outlet />
        </div>
      </main>
      {toast && <Toast message={toast.message} type={toast.type} onClose={clearToast} />}
    </div>
  )
}
