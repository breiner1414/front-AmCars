import { useState } from 'react'
import apiService from './services/api.service.js'
import RegisterOwner from './components/RegisterOwner.jsx'
import RegisterMechanic from './components/RegisterMechanic.jsx'
import Notification from './components/Notification.jsx'
import './App.css'

function App() {
  // Estado para controlar la vista actual: 'login', 'registerOwner', 'registerMechanic', 'selectRegister'
  const [currentView, setCurrentView] = useState('login')

  // Estado para notificaciones
  const [notification, setNotification] = useState(null)

  // Estados para el formulario de login
  const [username, setUsername] = useState('')
  const [password, setPassword] = useState('')
  const [loginResponse, setLoginResponse] = useState(null)
  const [loginLoading, setLoginLoading] = useState(false)
  const [loginError, setLoginError] = useState(null)

  // Función para manejar el login
  const handleLogin = async (e) => {
    e.preventDefault()
    setLoginLoading(true)
    setLoginError(null)
    setLoginResponse(null)

    try {
      const response = await apiService.post('/auth/login', {
        username,
        password,
      })
      setLoginResponse(response)
      // Aquí puedes manejar el éxito del login, por ejemplo, guardar el token y redirigir
      console.log('Login exitoso:', response)
    } catch (err) {
      setLoginError({
        message: err.message || 'Error al iniciar sesión',
        status: err.status,
        data: err.data,
      })
      setLoginResponse(null)
    } finally {
      setLoginLoading(false)
    }
  }

  // Renderizar vista de selección de registro
  if (currentView === 'selectRegister') {
    return (
      <div className="login-container">
        <div className="login-background">
          <div className="car-icon">🚗</div>
          <div className="motorcycle-icon">🏍️</div>
          <div className="gear-icon">⚙️</div>
          <div className="bell-icon">🔔</div>
          <div className="phone-icon">📱</div>
        </div>

        <div className="login-card" style={{ maxWidth: '500px' }}>
          <div className="login-header">
            <div className="logo-container">
              <span className="logo-icon">📝</span>
              <h1 className="login-title">Registro</h1>
            </div>
            <p className="login-subtitle">Selecciona el tipo de cuenta</p>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem', marginTop: '2rem' }}>
            <button
              type="button"
              className="login-button"
              onClick={() => setCurrentView('registerOwner')}
              style={{ width: '100%' }}
            >
              <span>🚗</span>
              Registrarse como Propietario
            </button>
            <button
              type="button"
              className="register-button"
              onClick={() => setCurrentView('registerMechanic')}
              style={{ width: '100%' }}
            >
              <span>🔧</span>
              Registrarse como Mecánico
            </button>
          </div>

          <div style={{ marginTop: '2rem', textAlign: 'center' }}>
            <button
              type="button"
              className="forgot-password-link"
              onClick={() => setCurrentView('login')}
              style={{ background: 'none', border: 'none', cursor: 'pointer' }}
            >
              <span>←</span>
              Volver al Login
            </button>
          </div>
        </div>
      </div>
    )
  }

  // Función para mostrar notificación y redirigir al login
  const handleRegisterSuccess = (message) => {
    setNotification({ message, type: 'success' })
    setCurrentView('login')
  }

  // Renderizar vista de registro de propietario
  if (currentView === 'registerOwner') {
    return (
      <RegisterOwner
        onBack={() => setCurrentView('selectRegister')}
        onSuccess={handleRegisterSuccess}
      />
    )
  }

  // Renderizar vista de registro de mecánico
  if (currentView === 'registerMechanic') {
    return (
      <RegisterMechanic
        onBack={() => setCurrentView('selectRegister')}
        onSuccess={handleRegisterSuccess}
      />
    )
  }

  // Vista de login (por defecto)
  return (
    <>
      {notification && (
        <Notification
          message={notification.message}
          type={notification.type}
          onClose={() => setNotification(null)}
        />
      )}
      <div className="login-container">
      <div className="login-background">
        <div className="car-icon">🚗</div>
        <div className="motorcycle-icon">🏍️</div>
        <div className="gear-icon">⚙️</div>
        <div className="bell-icon">🔔</div>
        <div className="phone-icon">📱</div>
      </div>
      
      <div className="login-card">
        <div className="login-header">
          <div className="logo-container">
            <span className="logo-icon">🔧</span>
            <h1 className="login-title">AmCars</h1>
          </div>
          <p className="login-subtitle">Mecánica y Automóviles</p>
        </div>

        <form onSubmit={handleLogin} className="login-form">
          <div className="form-group">
            <label htmlFor="username" className="form-label">
              <span className="label-icon">👤</span>
              Usuario
            </label>
            <input
              id="username"
              type="text"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              required
              placeholder="Ingresa tu usuario"
              className="form-input"
              disabled={loginLoading}
            />
          </div>

          <div className="form-group">
            <label htmlFor="password" className="form-label">
              <span className="label-icon">🔒</span>
              Contraseña
            </label>
            <input
              id="password"
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              placeholder="Ingresa tu contraseña"
              className="form-input"
              disabled={loginLoading}
            />
          </div>

          <div className="buttons-container">
            <button
              type="submit"
              disabled={loginLoading}
              className="login-button"
            >
              {loginLoading ? (
                <>
                  <span className="spinner"></span>
                  Iniciando sesión...
                </>
              ) : (
                <>
                  <span>🚀</span>
                  Iniciar Sesión
                </>
              )}
            </button>
            <button
              type="button"
              className="register-button"
              onClick={() => setCurrentView('selectRegister')}
            >
              <span>📝</span>
              Registrarte
            </button>
          </div>

          <div className="forgot-password-container">
            <a href="#" className="forgot-password-link" onClick={(e) => {
              e.preventDefault()
              // Aquí puedes agregar la lógica para recuperar contraseña
              console.log('Recuperar contraseña')
            }}>
              <span>🔑</span>
              ¿Olvidaste tu contraseña?
            </a>
          </div>
        </form>

        {/* Mostrar error de login */}
        {loginError && (
          <div className="alert alert-error">
            <div className="alert-header">
              <span className="alert-icon">⚠️</span>
              <strong>Error al iniciar sesión</strong>
            </div>
            <p className="alert-message">
              {loginError.message} {loginError.status && `(Status: ${loginError.status})`}
            </p>
            {loginError.data && (
              <details className="alert-details">
                <summary>Detalles del error</summary>
                <pre>{JSON.stringify(loginError.data, null, 2)}</pre>
              </details>
            )}
          </div>
        )}

        {/* Mostrar respuesta del login */}
        {loginResponse && (
          <div className="alert alert-success">
            <div className="alert-header">
              <span className="alert-icon">✅</span>
              <strong>¡Login exitoso!</strong>
            </div>
            <details className="alert-details">
              <summary>Ver respuesta del servidor</summary>
              <pre>{JSON.stringify(loginResponse, null, 2)}</pre>
            </details>
          </div>
        )}

        <div className="login-footer">
          <p className="endpoint-info">
            <span className="endpoint-label">Endpoint:</span>
            <code>POST /api/auth/login</code>
          </p>
          <p className="endpoint-url">
            <code>http://localhost:8080/api/auth/login</code>
          </p>
        </div>
      </div>
    </div>
    </>
  )
}

export default App
