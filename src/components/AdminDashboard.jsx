import { useState } from 'react'
import { sendToSheets, getFromSheets, syncWithSheets } from '../services/sheetsService'
import './AdminDashboard.css'

function AdminDashboard({ attendanceData, onLogout }) {
  const [selectedDate, setSelectedDate] = useState(new Date().toLocaleDateString('id-ID'))
  const [selectedUser, setSelectedUser] = useState('all')
  const [isLoading, setIsLoading] = useState(false)
  const [syncStatus, setSyncStatus] = useState('')

  // Get unique users
  const users = [...new Set(attendanceData.map(record => record.name))].sort()
  
  // Get unique dates
  const dates = [...new Set(attendanceData.map(record => record.date))].sort((a, b) => new Date(b) - new Date(a))

  // Filter data based on selected filters
  const filteredData = attendanceData.filter(record => {
    const dateMatch = selectedDate === 'all' || record.date === selectedDate
    const userMatch = selectedUser === 'all' || record.name === selectedUser
    return dateMatch && userMatch
  })

  const statusOptions = {
    'H': { label: 'Hadir', color: '#4CAF50' },
    'I': { label: 'Izin', color: '#FF9800' },
    'S': { label: 'Sakit', color: '#2196F3' },
    'A': { label: 'Alpha', color: '#F44336' }
  }

  // Get statistics
  const getStats = () => {
    const stats = { H: 0, I: 0, S: 0, A: 0 }
    filteredData.forEach(record => {
      stats[record.status] = (stats[record.status] || 0) + 1
    })
    return stats
  }

  const stats = getStats()

  // Fungsi untuk sinkronisasi dengan Google Sheets
  const handleSyncToSheets = async () => {
    setIsLoading(true)
    setSyncStatus('Mengirim data ke Google Sheets...')
    
    try {
      const result = await syncWithSheets(attendanceData)
      if (result.success) {
        setSyncStatus('✅ Data berhasil disinkronisasi ke Google Sheets!')
      } else {
        setSyncStatus('❌ Gagal mengirim data: ' + result.error)
      }
    } catch (error) {
      setSyncStatus('❌ Error: ' + error.message)
    }
    
    setIsLoading(false)
    setTimeout(() => setSyncStatus(''), 5000)
  }

  // Fungsi untuk mengambil data dari Google Sheets
  const handleLoadFromSheets = async () => {
    setIsLoading(true)
    setSyncStatus('Mengambil data dari Google Sheets...')
    
    try {
      const result = await getFromSheets()
      if (result.success) {
        setSyncStatus('✅ Data berhasil dimuat dari Google Sheets!')
        // Di sini Anda bisa menambahkan logika untuk merge data
      } else {
        setSyncStatus('❌ Gagal mengambil data: ' + result.error)
      }
    } catch (error) {
      setSyncStatus('❌ Error: ' + error.message)
    }
    
    setIsLoading(false)
    setTimeout(() => setSyncStatus(''), 5000)
  }

  // Fungsi untuk export data ke CSV
  const handleExportCSV = () => {
    const csvContent = [
      ['No', 'Nama', 'Tanggal', 'Status'],
      ...filteredData.map((record, index) => [
        index + 1,
        record.name,
        record.date,
        `${record.status} - ${statusOptions[record.status].label}`
      ])
    ].map(row => row.join(',')).join('\n')
    
    const blob = new Blob([csvContent], { type: 'text/csv' })
    const url = window.URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = `absensi_${new Date().toLocaleDateString('id-ID').replace(/\//g, '-')}.csv`
    a.click()
    window.URL.revokeObjectURL(url)
  }

  return (
    <div className="admin-dashboard">
      <div className="dashboard-header">
        <h1>Dashboard Admin</h1>
        <button onClick={onLogout} className="logout-btn">
          Logout
        </button>
      </div>

      <div className="filters-section">
        <h3>Filter Data</h3>
        <div className="filters">
          <div className="filter-group">
            <label>Tanggal:</label>
            <select 
              value={selectedDate} 
              onChange={(e) => setSelectedDate(e.target.value)}
            >
              <option value="all">Semua Tanggal</option>
              {dates.map(date => (
                <option key={date} value={date}>{date}</option>
              ))}
            </select>
          </div>
          
          <div className="filter-group">
            <label>User:</label>
            <select 
              value={selectedUser} 
              onChange={(e) => setSelectedUser(e.target.value)}
            >
              <option value="all">Semua User</option>
              {users.map(user => (
                <option key={user} value={user}>{user}</option>
              ))}
            </select>
          </div>
        </div>
      </div>

      <div className="sync-section">
        <h3>Sinkronisasi Database</h3>
        <div className="sync-controls">
          <button 
            onClick={handleSyncToSheets}
            disabled={isLoading}
            className="sync-btn primary"
          >
            {isLoading ? '⏳ Mengirim...' : '📤 Kirim ke Google Sheets'}
          </button>
          
          <button 
            onClick={handleLoadFromSheets}
            disabled={isLoading}
            className="sync-btn secondary"
          >
            {isLoading ? '⏳ Memuat...' : '📥 Ambil dari Google Sheets'}
          </button>
          
          <button 
            onClick={handleExportCSV}
            className="sync-btn export"
          >
            📊 Export CSV
          </button>
        </div>
        
        {syncStatus && (
          <div className={`sync-status ${syncStatus.includes('✅') ? 'success' : 'error'}`}>
            {syncStatus}
          </div>
        )}
        
        <div className="sheets-info">
          <h4>Cara Setup Google Sheets:</h4>
          <ol>
            <li>Buat Google Sheets baru</li>
            <li>Buat header: Nama, Tanggal, Status, Waktu</li>
            <li>Buka Extensions → Apps Script</li>
            <li>Copy script yang disediakan</li>
            <li>Deploy sebagai Web App</li>
            <li>Update SCRIPT_ID di kode</li>
          </ol>
        </div>
      </div>

      <div className="stats-section">
        <h3>Statistik Absensi</h3>
        <div className="stats-grid">
          {Object.entries(stats).map(([status, count]) => (
            <div key={status} className="stat-card">
              <div 
                className="stat-icon"
                style={{ backgroundColor: statusOptions[status].color }}
              >
                {status}
              </div>
              <div className="stat-info">
                <div className="stat-count">{count}</div>
                <div className="stat-label">{statusOptions[status].label}</div>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="attendance-table-section">
        <h3>Data Absensi</h3>
        {filteredData.length > 0 ? (
          <div className="table-container">
            <table className="attendance-table">
              <thead>
                <tr>
                  <th>No</th>
                  <th>Nama</th>
                  <th>Tanggal</th>
                  <th>Status</th>
                </tr>
              </thead>
              <tbody>
                {filteredData
                  .sort((a, b) => {
                    // Sort by date (newest first), then by name
                    const dateCompare = new Date(b.date) - new Date(a.date)
                    if (dateCompare !== 0) return dateCompare
                    return a.name.localeCompare(b.name)
                  })
                  .map((record, index) => (
                    <tr key={record.id}>
                      <td>{index + 1}</td>
                      <td>{record.name}</td>
                      <td>{record.date}</td>
                      <td>
                        <span 
                          className={`status-badge status-${record.status.toLowerCase()}`}
                          style={{ backgroundColor: statusOptions[record.status].color }}
                        >
                          {record.status} - {statusOptions[record.status].label}
                        </span>
                      </td>
                    </tr>
                  ))}
              </tbody>
            </table>
          </div>
        ) : (
          <div className="no-data">
            <p>Tidak ada data absensi untuk filter yang dipilih.</p>
          </div>
        )}
      </div>

      <div className="summary-section">
        <h3>Ringkasan</h3>
        <div className="summary-info">
          <p><strong>Total User:</strong> {users.length}</p>
          <p><strong>Total Record:</strong> {filteredData.length}</p>
          <p><strong>Tanggal Terakhir:</strong> {dates[0] || 'Belum ada data'}</p>
        </div>
      </div>
    </div>
  )
}

export default AdminDashboard