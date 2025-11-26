import { useState } from 'react'
import apiService from '../services/api.service.js'
import '../App.css'

function RegisterOwner({ onBack, onSuccess }) {
  const [formData, setFormData] = useState({
    role: 'OWNER',
    username: '',
    password: '',
    email: '',
    tipoDocumento: 'CC',
    numeroDoc: '',
    telefono: '',
  })

  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)

  const handleChange = (e) => {
    const { name, value } = e.target
    setFormData((prev) => ({
      ...prev,
      [name]: name === 'numeroDoc' || name === 'telefono' ? value : value,
    }))
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setLoading(true)
    setError(null)

    try {
      // Convertir numeroDoc y telefono a números
      const payload = {
        ...formData,
        numeroDoc: parseInt(formData.numeroDoc),
        telefono: parseInt(formData.telefono),
      }

      const response = await apiService.post('/vehicle-owners', payload)
      // Si llegamos aquí, el registro fue exitoso (200)
      // Limpiar formulario
      setFormData({
        role: 'OWNER',
        username: '',
        password: '',
        email: '',
        tipoDocumento: 'CC',
        numeroDoc: '',
        telefono: '',
      })
      // Redirigir al login con notificación
      if (onSuccess) {
        onSuccess('¡Registro exitoso! Tu cuenta de propietario ha sido creada correctamente.')
      }
    } catch (err) {
      setError({
        message: err.message || 'Error al registrar propietario',
        status: err.status,
        data: err.data,
      })
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="login-container">
      <div className="login-background">
        <div className="car-icon">🚗</div>
        <div className="motorcycle-icon">🏍️</div>
        <div className="gear-icon">⚙️</div>
        <div className="bell-icon">🔔</div>
        <div className="phone-icon">📱</div>
      </div>

      <div className="login-card" style={{ maxWidth: '550px' }}>
        <div className="login-header">
          <div className="logo-container">
            <span className="logo-icon">🚗</span>
            <h1 className="login-title">Registro Propietario</h1>
          </div>
          <p className="login-subtitle">Registra tu vehículo en AmCars</p>
        </div>

        <form onSubmit={handleSubmit} className="login-form">
          <div className="form-group">
            <label htmlFor="username" className="form-label">
              <span className="label-icon">👤</span>
              Usuario
            </label>
            <input
              id="username"
              name="username"
              type="text"
              value={formData.username}
              onChange={handleChange}
              required
              placeholder="Ingresa tu usuario"
              className="form-input"
              disabled={loading}
            />
          </div>

          <div className="form-group">
            <label htmlFor="password" className="form-label">
              <span className="label-icon">🔒</span>
              Contraseña
            </label>
            <input
              id="password"
              name="password"
              type="password"
              value={formData.password}
              onChange={handleChange}
              required
              placeholder="Ingresa tu contraseña"
              className="form-input"
              disabled={loading}
            />
          </div>

          <div className="form-group">
            <label htmlFor="email" className="form-label">
              <span className="label-icon">📧</span>
              Email
            </label>
            <input
              id="email"
              name="email"
              type="email"
              value={formData.email}
              onChange={handleChange}
              required
              placeholder="tu@email.com"
              className="form-input"
              disabled={loading}
            />
          </div>

          <div className="form-group">
            <label htmlFor="tipoDocumento" className="form-label">
              <span className="label-icon">📄</span>
              Tipo de Documento
            </label>
            <select
              id="tipoDocumento"
              name="tipoDocumento"
              value={formData.tipoDocumento}
              onChange={handleChange}
              required
              className="form-input"
              disabled={loading}
            >
              <option value="CC">Cédula de Ciudadanía (CC)</option>
              <option value="CE">Cédula de Extranjería (CE)</option>
              <option value="PA">Pasaporte (PA)</option>
              <option value="TI">Tarjeta de Identidad (TI)</option>
            </select>
          </div>

          <div className="form-group">
            <label htmlFor="numeroDoc" className="form-label">
              <span className="label-icon">🔢</span>
              Número de Documento
            </label>
            <input
              id="numeroDoc"
              name="numeroDoc"
              type="number"
              value={formData.numeroDoc}
              onChange={handleChange}
              required
              placeholder="12345678"
              className="form-input"
              disabled={loading}
            />
          </div>

          <div className="form-group">
            <label htmlFor="telefono" className="form-label">
              <span className="label-icon">📱</span>
              Teléfono
            </label>
            <input
              id="telefono"
              name="telefono"
              type="number"
              value={formData.telefono}
              onChange={handleChange}
              required
              placeholder="3001234567"
              className="form-input"
              disabled={loading}
            />
          </div>

          <div className="buttons-container">
            <button
              type="submit"
              disabled={loading}
              className="login-button"
            >
              {loading ? (
                <>
                  <span className="spinner"></span>
                  Registrando...
                </>
              ) : (
                <>
                  <span>✅</span>
                  Registrarse
                </>
              )}
            </button>
            <button
              type="button"
              className="register-button"
              onClick={onBack}
              disabled={loading}
            >
              <span>←</span>
              Volver
            </button>
          </div>
        </form>

        {error && (
          <div className="alert alert-error">
            <div className="alert-header">
              <span className="alert-icon">⚠️</span>
              <strong>Error al registrar</strong>
            </div>
            <p className="alert-message">
              {error.message} {error.status && `(Status: ${error.status})`}
            </p>
            {error.data && (
              <details className="alert-details">
                <summary>Detalles del error</summary>
                <pre>{JSON.stringify(error.data, null, 2)}</pre>
              </details>
            )}
          </div>
        )}

        <div className="login-footer">
          <p className="endpoint-info">
            <span className="endpoint-label">Endpoint:</span>
            <code>POST /api/vehicle-owners</code>
          </p>
          <p className="endpoint-url">
            <code>http://localhost:8080/api/vehicle-owners</code>
          </p>
        </div>
      </div>
    </div>
  )
}

export default RegisterOwner

