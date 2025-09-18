import { useState } from 'react'
import './LoginPage.css'

function LoginPage({ onLogin }) {
  const [loginType, setLoginType] = useState('user')
  const [userName, setUserName] = useState('')
  const [adminPassword, setAdminPassword] = useState('')
  const [error, setError] = useState('')

  const handleUserLogin = (e) => {
    e.preventDefault()
    if (userName.trim()) {
      onLogin(userName.trim(), 'user')
    } else {
      setError('Nama tidak boleh kosong')
    }
  }

  const handleAdminLogin = (e) => {
    e.preventDefault()
    // Password admin adalah "admin123"
    if (adminPassword === 'admin123') {
      onLogin('Admin', 'admin')
    } else {
      setError('Password admin salah')
    }
  }

  return (
    <div className="login-container">
      <div className="login-card">
        <h1>Sistem Absensi</h1>
        
        <div className="login-tabs">
          <button 
            className={loginType === 'user' ? 'active' : ''}
            onClick={() => {
              setLoginType('user')
              setError('')
            }}
          >
            User
          </button>
          <button 
            className={loginType === 'admin' ? 'active' : ''}
            onClick={() => {
              setLoginType('admin')
              setError('')
            }}
          >
            Admin
          </button>
        </div>

        {error && <div className="error-message">{error}</div>}

        {loginType === 'user' ? (
          <form onSubmit={handleUserLogin} className="login-form">
            <div className="form-group">
              <label>Nama:</label>
              <input
                type="text"
                value={userName}
                onChange={(e) => setUserName(e.target.value)}
                placeholder="Masukkan nama Anda"
                required
              />
            </div>
            <button type="submit" className="login-btn">
              Masuk sebagai User
            </button>
          </form>
        ) : (
          <form onSubmit={handleAdminLogin} className="login-form">
            <div className="form-group">
              <label>Password Admin:</label>
              <input
                type="password"
                value={adminPassword}
                onChange={(e) => setAdminPassword(e.target.value)}
                placeholder="Masukkan password admin"
                required
              />
            </div>
            <button type="submit" className="login-btn">
              Masuk sebagai Admin
            </button>
            <p className="admin-hint">
              <small>Hint: Password default adalah "admin123"</small>
            </p>
          </form>
        )}
      </div>
    </div>
  )
}

export default LoginPage