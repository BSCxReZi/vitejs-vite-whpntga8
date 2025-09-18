import { useState, useEffect } from 'react'
import { sendToSheets } from './services/sheetsService'
import LoginPage from './components/LoginPage'
import UserDashboard from './components/UserDashboard'
import AdminDashboard from './components/AdminDashboard'
import './App.css'

function App() {
  const [currentUser, setCurrentUser] = useState(null)
  const [userType, setUserType] = useState(null)
  const [attendanceData, setAttendanceData] = useState([])

  useEffect(() => {
    const savedData = localStorage.getItem('attendanceData')
    if (savedData) {
      setAttendanceData(JSON.parse(savedData))
    }
  }, [])

  useEffect(() => {
    localStorage.setItem('attendanceData', JSON.stringify(attendanceData))
  }, [attendanceData])

  const handleLogin = (user, type) => {
    setCurrentUser(user)
    setUserType(type)
  }

  const handleLogout = () => {
    setCurrentUser(null)
    setUserType(null)
  }

  const handleAttendance = (name, status) => {
    const today = new Date().toLocaleDateString('id-ID')
    const timestamp = new Date().toLocaleString('id-ID')
    const newRecord = {
      id: Date.now(),
      name,
      date: today,
      status,
      timestamp
    }
    
    const existingRecord = attendanceData.find(
      record => record.name === name && record.date === today
    )
    
    if (existingRecord) {
      setAttendanceData(prev => 
        prev.map(record => 
          record.id === existingRecord.id 
            ? { ...record, status, timestamp }
            : record
        )
      )
    } else {
      setAttendanceData(prev => [...prev, newRecord])
    }
    
    sendToSheets(newRecord).then(result => {
      if (result.success) {
        console.log('Data berhasil dikirim ke Google Sheets')
      } else {
        console.error('Gagal mengirim ke Google Sheets:', result.error)
      }
    })
  }

  // Konten utama (login/dashboard)
  const renderContent = () => {
    if (!currentUser) {
      return <LoginPage onLogin={handleLogin} />
    }
    if (userType === 'admin') {
      return (
        <AdminDashboard 
          attendanceData={attendanceData}
          onLogout={handleLogout}
        />
      )
    }
    return (
      <UserDashboard 
        userName={currentUser}
        onAttendance={handleAttendance}
        onLogout={handleLogout}
        attendanceData={attendanceData}
      />
    )
  }

  return (
    <div className="app-layout">
      <div className="app-content">
        {renderContent()}
      </div>
      <div className="app-photo">
        <img 
          src="/foto-profil.jpg" 
          alt="Foto Profil" 
        />
      </div>
    </div>
  )
}

export default App
