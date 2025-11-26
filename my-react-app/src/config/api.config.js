/**
 * Configuración del API
 * Define la URL base y configuración para las llamadas al backend
 */

// URL base del API - en desarrollo usa el proxy de Vite, en producción usa la URL completa
export const API_BASE_URL = import.meta.env.PROD
  ? 'http://localhost:8080/api' // Cambiar por la URL de producción cuando sea necesario
  : '/api' // En desarrollo, usa el proxy configurado en vite.config.js

// Configuración por defecto para las peticiones
export const API_CONFIG = {
  baseURL: API_BASE_URL,
  timeout: 10000, // 10 segundos
  headers: {
    'Content-Type': 'application/json',
    'Accept': 'application/json',
  },
}

