import { API_CONFIG } from '../config/api.config.js'

/**
 * Servicio base para realizar peticiones HTTP al backend
 */
class ApiService {
  constructor() {
    this.baseURL = API_CONFIG.baseURL
    this.defaultHeaders = API_CONFIG.headers
  }

  /**
   * Construye la URL completa para la petición
   * @param {string} endpoint - Endpoint relativo (ej: '/cars', '/users')
   * @returns {string} URL completa
   */
  buildUrl(endpoint) {
    // Si el endpoint ya incluye la URL completa, retornarlo tal cual
    if (endpoint.startsWith('http://') || endpoint.startsWith('https://')) {
      return endpoint
    }
    
    // Asegurar que el endpoint comience con /
    const normalizedEndpoint = endpoint.startsWith('/') ? endpoint : `/${endpoint}`
    
    // Si baseURL ya termina con /, evitar doble barra
    const base = this.baseURL.endsWith('/') ? this.baseURL.slice(0, -1) : this.baseURL
    
    return `${base}${normalizedEndpoint}`
  }

  /**
   * Construye las opciones de la petición
   * @param {Object} options - Opciones personalizadas
   * @returns {Object} Opciones completas para fetch
   */
  buildRequestOptions(options = {}) {
    const {
      method = 'GET',
      headers = {},
      body = null,
      ...restOptions
    } = options

    const requestOptions = {
      method,
      headers: {
        ...this.defaultHeaders,
        ...headers,
      },
      ...restOptions,
    }

    // Solo agregar body si existe y no es GET o HEAD
    if (body && !['GET', 'HEAD'].includes(method.toUpperCase())) {
      requestOptions.body = typeof body === 'string' ? body : JSON.stringify(body)
    }

    return requestOptions
  }

  /**
   * Maneja la respuesta de la petición
   * @param {Response} response - Respuesta de fetch
   * @returns {Promise} Datos parseados o error
   */
  async handleResponse(response) {
    const contentType = response.headers.get('content-type')
    const isJson = contentType && contentType.includes('application/json')

    let data
    try {
      data = isJson ? await response.json() : await response.text()
    } catch (error) {
      data = null
    }

    if (!response.ok) {
      const error = {
        status: response.status,
        statusText: response.statusText,
        data,
        message: data?.message || data || `Error ${response.status}: ${response.statusText}`,
      }
      throw error
    }

    return data
  }

  /**
   * Realiza una petición HTTP genérica
   * @param {string} endpoint - Endpoint relativo
   * @param {Object} options - Opciones de la petición
   * @returns {Promise} Respuesta de la petición
   */
  async request(endpoint, options = {}) {
    try {
      const url = this.buildUrl(endpoint)
      const requestOptions = this.buildRequestOptions(options)

      const response = await fetch(url, requestOptions)
      return await this.handleResponse(response)
    } catch (error) {
      // Si es un error que ya tiene estructura, relanzarlo
      if (error.status) {
        throw error
      }
      // Error de red u otro error
      throw {
        message: error.message || 'Error de conexión con el servidor',
        error,
      }
    }
  }

  /**
   * GET request
   * @param {string} endpoint - Endpoint relativo
   * @param {Object} params - Parámetros de consulta (query params)
   * @param {Object} options - Opciones adicionales
   * @returns {Promise}
   */
  async get(endpoint, params = {}, options = {}) {
    let url = endpoint
    if (Object.keys(params).length > 0) {
      const queryString = new URLSearchParams(params).toString()
      url = `${endpoint}?${queryString}`
    }
    return this.request(url, { ...options, method: 'GET' })
  }

  /**
   * POST request
   * @param {string} endpoint - Endpoint relativo
   * @param {Object} data - Datos a enviar
   * @param {Object} options - Opciones adicionales
   * @returns {Promise}
   */
  async post(endpoint, data = {}, options = {}) {
    return this.request(endpoint, {
      ...options,
      method: 'POST',
      body: data,
    })
  }

  /**
   * PUT request
   * @param {string} endpoint - Endpoint relativo
   * @param {Object} data - Datos a enviar
   * @param {Object} options - Opciones adicionales
   * @returns {Promise}
   */
  async put(endpoint, data = {}, options = {}) {
    return this.request(endpoint, {
      ...options,
      method: 'PUT',
      body: data,
    })
  }

  /**
   * PATCH request
   * @param {string} endpoint - Endpoint relativo
   * @param {Object} data - Datos a enviar
   * @param {Object} options - Opciones adicionales
   * @returns {Promise}
   */
  async patch(endpoint, data = {}, options = {}) {
    return this.request(endpoint, {
      ...options,
      method: 'PATCH',
      body: data,
    })
  }

  /**
   * DELETE request
   * @param {string} endpoint - Endpoint relativo
   * @param {Object} options - Opciones adicionales
   * @returns {Promise}
   */
  async delete(endpoint, options = {}) {
    return this.request(endpoint, {
      ...options,
      method: 'DELETE',
    })
  }
}

// Exportar una instancia única del servicio
export const apiService = new ApiService()
export default apiService

