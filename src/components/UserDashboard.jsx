import { useState } from 'react'
import './UserDashboard.css'

function UserDashboard({ userName, onAttendance, onLogout, attendanceData }) {
  const [selectedStatus, setSelectedStatus] = useState('')
  const [message, setMessage] = useState('')

  const today = new Date().toLocaleDateString('id-ID')
  
  // Check if user already has attendance for today
  const todayAttendance = attendanceData.find(
    record => record.name === userName && record.date === today
  )

  const handleSubmitAttendance = () => {
    if (selectedStatus) {
      onAttendance(userName, selectedStatus)
      setMessage(`Absensi berhasil: ${selectedStatus}`)
      setTimeout(() => setMessage(''), 3000)
    }
  }

  const statusOptions = [
    { value: 'H', label: 'Hadir', color: '#4CAF50' },
    { value: 'I', label: 'Izin', color: '#FF9800' },
    { value: 'S', label: 'Sakit', color: '#2196F3' },
    { value: 'A', label: 'Alpha', color: '#F44336' }
  ]

  return (
    <div className="dashboard-container">
      <div className="dashboard-header">
        <h1>Dashboard User</h1>
        <button onClick={onLogout} className="logout-btn">
          Logout
        </button>
      </div>

      <div className="user-info">
        <h2>Selamat datang, {userName}!</h2>
        <p className="date">Tanggal: {today}</p>
      </div>

      <div className="attendance-section">
        <h3>Absensi Hari Ini</h3>
        
        {todayAttendance ? (
          <div className="attendance-status">
            <p>Status absensi Anda hari ini:</p>
            <div className={`status-badge status-${todayAttendance.status.toLowerCase()}`}>
              {todayAttendance.status} - {statusOptions.find(opt => opt.value === todayAttendance.status)?.label}
            </div>
            <p className="change-status">Anda dapat mengubah status absensi:</p>
          </div>
        ) : (
          <p>Anda belum melakukan absensi hari ini.</p>
        )}

        <div className="status-options">
          {statusOptions.map(option => (
            <button
              key={option.value}
              className={`status-btn ${selectedStatus === option.value ? 'selected' : ''}`}
              style={{ borderColor: option.color }}
              onClick={() => setSelectedStatus(option.value)}
            >
              <span className="status-code" style={{ color: option.color }}>
                {option.value}
              </span>
              <span className="status-label">{option.label}</span>
            </button>
          ))}
        </div>

        <button 
          onClick={handleSubmitAttendance}
          disabled={!selectedStatus}
          className="submit-btn"
        >
          {todayAttendance ? 'Update Absensi' : 'Submit Absensi'}
        </button>

        {message && <div className="success-message">{message}</div>}
      </div>

      <div className="attendance-history">
        <h3>Riwayat Absensi Anda</h3>
        <div className="history-list">
          {attendanceData
            .filter(record => record.name === userName)
            .sort((a, b) => new Date(b.date) - new Date(a.date))
            .map(record => (
              <div key={record.id} className="history-item">
                <span className="history-date">{record.date}</span>
                <span className={`history-status status-${record.status.toLowerCase()}`}>
                  {record.status} - {statusOptions.find(opt => opt.value === record.status)?.label}
                </span>
              </div>
            ))}
        </div>
        {attendanceData.filter(record => record.name === userName).length === 0 && (
          <p className="no-history">Belum ada riwayat absensi.</p>
        )}
      </div>
    </div>
  )
}

export default UserDashboard