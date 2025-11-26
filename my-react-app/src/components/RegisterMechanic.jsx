import { useState } from 'react'
import apiService from '../services/api.service.js'
import '../App.css'

function RegisterMechanic({ onBack, onSuccess }) {
  const [formData, setFormData] = useState({
    role: 'MECHANIC',
    username: '',
    password: '',
    email: '',
    tipoDocumento: 'CC',
    numeroDoc: '',
    telefono: '',
    direccionTaller: '',
    telefonoTaller: '',
    nombreTaller: '',
    horarioAtencion: '',
    especialidades: [],
  })

  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)

  const especialidadesOptions = ['MECANICO', 'MOTORES', 'FRENOS', 'ELECTRICIDAD', 'AIRE_ACONDICIONADO', 'TRANSMISION', 'SUSPENSION']

  const handleChange = (e) => {
    const { name, value } = e.target
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }))
  }

  const handleEspecialidadChange = (e) => {
    const { value, checked } = e.target
    setFormData((prev) => {
      const especialidades = checked
        ? [...prev.especialidades, value]
        : prev.especialidades.filter((esp) => esp !== value)
      return { ...prev, especialidades }
    })
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setLoading(true)
    setError(null)

    try {
      // Convertir numeroDoc, telefono y telefonoTaller a números
      const payload = {
        ...formData,
        numeroDoc: parseInt(formData.numeroDoc),
        telefono: parseInt(formData.telefono),
        telefonoTaller: parseInt(formData.telefonoTaller),
      }

      const response = await apiService.post('/mechanics', payload)
      // Si llegamos aquí, el registro fue exitoso (200)
      // Limpiar formulario
      setFormData({
        role: 'MECHANIC',
        username: '',
        password: '',
        email: '',
        tipoDocumento: 'CC',
        numeroDoc: '',
        telefono: '',
        direccionTaller: '',
        telefonoTaller: '',
        nombreTaller: '',
        horarioAtencion: '',
        especialidades: [],
      })
      // Redirigir al login con notificación
      if (onSuccess) {
        onSuccess('¡Registro exitoso! Tu cuenta de mecánico ha sido creada correctamente.')
      }
    } catch (err) {
      setError({
        message: err.message || 'Error al registrar mecánico',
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

      <div className="login-card" style={{ maxWidth: '600px', maxHeight: '90vh', overflowY: 'auto' }}>
        <div className="login-header">
          <div className="logo-container">
            <span className="logo-icon">🔧</span>
            <h1 className="login-title">Registro Mecánico</h1>
          </div>
          <p className="login-subtitle">Registra tu taller en AmCars</p>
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
              placeholder="tu@taller.com"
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
              Teléfono Personal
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

          <div className="form-group">
            <label htmlFor="nombreTaller" className="form-label">
              <span className="label-icon">🏢</span>
              Nombre del Taller
            </label>
            <input
              id="nombreTaller"
              name="nombreTaller"
              type="text"
              value={formData.nombreTaller}
              onChange={handleChange}
              required
              placeholder="Taller Juan"
              className="form-input"
              disabled={loading}
            />
          </div>

          <div className="form-group">
            <label htmlFor="direccionTaller" className="form-label">
              <span className="label-icon">📍</span>
              Dirección del Taller
            </label>
            <input
              id="direccionTaller"
              name="direccionTaller"
              type="text"
              value={formData.direccionTaller}
              onChange={handleChange}
              required
              placeholder="Calle 123 #45-67"
              className="form-input"
              disabled={loading}
            />
          </div>

          <div className="form-group">
            <label htmlFor="telefonoTaller" className="form-label">
              <span className="label-icon">☎️</span>
              Teléfono del Taller
            </label>
            <input
              id="telefonoTaller"
              name="telefonoTaller"
              type="number"
              value={formData.telefonoTaller}
              onChange={handleChange}
              required
              placeholder="6012345678"
              className="form-input"
              disabled={loading}
            />
          </div>

          <div className="form-group">
            <label htmlFor="horarioAtencion" className="form-label">
              <span className="label-icon">🕐</span>
              Horario de Atención
            </label>
            <input
              id="horarioAtencion"
              name="horarioAtencion"
              type="text"
              value={formData.horarioAtencion}
              onChange={handleChange}
              required
              placeholder="Lun-Vie 8:00-18:00"
              className="form-input"
              disabled={loading}
            />
          </div>

          <div className="form-group">
            <label className="form-label">
              <span className="label-icon">🛠️</span>
              Especialidades
            </label>
            <div style={{ 
              display: 'grid', 
              gridTemplateColumns: 'repeat(auto-fit, minmax(150px, 1fr))', 
              gap: '0.75rem',
              marginTop: '0.5rem',
              padding: '1rem',
              background: 'rgba(255, 255, 255, 0.05)',
              borderRadius: '12px',
              border: '2px solid rgba(255, 255, 255, 0.1)'
            }}>
              {especialidadesOptions.map((esp) => (
                <label
                  key={esp}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '0.5rem',
                    color: 'rgba(255, 255, 255, 0.9)',
                    cursor: 'pointer',
                    fontSize: '0.9rem',
                  }}
                >
                  <input
                    type="checkbox"
                    value={esp}
                    checked={formData.especialidades.includes(esp)}
                    onChange={handleEspecialidadChange}
                    disabled={loading}
                    style={{
                      width: '18px',
                      height: '18px',
                      cursor: 'pointer',
                    }}
                  />
                  {esp}
                </label>
              ))}
            </div>
            {formData.especialidades.length === 0 && (
              <p style={{ 
                color: 'rgba(255, 107, 107, 0.8)', 
                fontSize: '0.85rem', 
                marginTop: '0.5rem' 
              }}>
                Selecciona al menos una especialidad
              </p>
            )}
          </div>

          <div className="buttons-container">
            <button
              type="submit"
              disabled={loading || formData.especialidades.length === 0}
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
            <code>POST /api/mechanics</code>
          </p>
          <p className="endpoint-url">
            <code>http://localhost:8080/api/mechanics</code>
          </p>
        </div>
      </div>
    </div>
  )
}

export default RegisterMechanic

